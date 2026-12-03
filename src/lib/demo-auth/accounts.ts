import {
  createHmac,
  randomBytes,
  randomUUID,
  scrypt,
  timingSafeEqual,
} from "node:crypto";
import { Pool } from "pg";

const MAX_PASSWORD_BYTES = 256;
const COST = { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };
const keySize = 32;
const blankSalt = Buffer.alloc(16);
const exampleDomains = new Set(["example.com", "example.net", "example.org"]);
const seededEmail = "student@example.com";

export type DemoAccount = { id: string; email: string; display_name: string };
type DemoAccountRow = DemoAccount & { password_hash: string };
export type DemoSignupInput = { name: string; email: string; password: string };
export type DemoAccountErrorCode = "invalid" | "duplicate" | "unavailable" | "try_later";

export class DemoAccountError extends Error {
  constructor(public readonly code: DemoAccountErrorCode) {
    super(code);
    this.name = "DemoAccountError";
  }
}

export function demoAuthEnabled() {
  return process.env.NEXT_PUBLIC_USE_MOCK === "true";
}

export function demoSignupConfigured() {
  return demoAuthEnabled() && Boolean(process.env.DEMO_DATABASE_URL?.trim());
}

export function parseDemoCredentials(email: unknown, password: unknown) {
  if (typeof email !== "string" || typeof password !== "string") {
    throw new DemoAccountError("invalid");
  }
  const normalized = email.trim().toLowerCase();
  const validEmail = /^[^@\s]+@([a-z0-9-]+(?:\.[a-z0-9-]+)+)$/.exec(normalized);
  if (
    !validEmail ||
    normalized.length > 254 ||
    !password ||
    Buffer.byteLength(password, "utf8") > MAX_PASSWORD_BYTES
  ) {
    throw new DemoAccountError("invalid");
  }
  return { email: normalized, password, domain: validEmail[1] };
}

export function parseDemoSignup(input: DemoSignupInput) {
  const values = parseDemoCredentials(input.email, input.password);
  const name =
    typeof input.name === "string" ? input.name.trim().replace(/\s+/gu, " ") : "";
  if (
    name.length < 2 ||
    name.length > 70 ||
    !(exampleDomains.has(values.domain) || values.domain.endsWith(".test")) ||
    [...values.password].length < 10
  ) {
    throw new DemoAccountError("invalid");
  }
  if (values.email === seededEmail) throw new DemoAccountError("duplicate");
  return { email: values.email, password: values.password, name };
}

let activeHashes = 0;
async function derive(password: string, salt: Buffer) {
  if (activeHashes >= 4) throw new DemoAccountError("try_later");
  activeHashes += 1;
  try {
    return await new Promise<Buffer>((resolve, reject) => {
      scrypt(password, salt, keySize, COST, (error, key) =>
        error ? reject(new DemoAccountError("unavailable")) : resolve(key)
      );
    });
  } finally {
    activeHashes -= 1;
  }
}

export async function makeDemoPasswordHash(password: string) {
  const salt = randomBytes(16);
  const key = await derive(password, salt);
  return `scrypt1:${salt.toString("hex")}:${key.toString("hex")}`;
}

export async function verifyDemoPassword(password: string, hash: string | undefined) {
  const match = /^scrypt1:([a-f0-9]{32}):([a-f0-9]{64})$/.exec(hash ?? "");
  // Unknown accounts still perform the same expensive operation.
  const key = await derive(password, match ? Buffer.from(match[1], "hex") : blankSalt);
  return match !== null && timingSafeEqual(key, Buffer.from(match[2], "hex"));
}

export async function consumeDemoAttempt(
  db: Pick<Pool, "query">,
  scope: "signup" | "login",
  fingerprint: string
) {
  const result = await db.query<{ attempts: number }>(
    `INSERT INTO fstudent_demo.auth_limits (scope, fingerprint)
      VALUES ($1, $2)
      ON CONFLICT (scope, fingerprint) DO UPDATE SET
        attempts = CASE WHEN auth_limits.window_started < now() - interval '15 minutes'
          THEN 1 ELSE least(auth_limits.attempts + 1, 1000000) END,
        window_started = CASE WHEN auth_limits.window_started < now() - interval '15 minutes'
          THEN now() ELSE auth_limits.window_started END
      RETURNING attempts`,
    [scope, fingerprint]
  );
  if (result.rows[0].attempts > (scope === "signup" ? 8 : 30)) {
    throw new DemoAccountError("try_later");
  }
}

export async function insertDemoAccount(
  db: Pick<Pool, "query">,
  input: ReturnType<typeof parseDemoSignup>
) {
  const hash = await makeDemoPasswordHash(input.password);
  const result = await db.query<DemoAccount>(
    `INSERT INTO fstudent_demo.accounts (id, email, display_name, password_hash)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (email) DO NOTHING
      RETURNING id, email, display_name`,
    [randomUUID(), input.email, input.name, hash]
  );
  if (!result.rows[0]) throw new DemoAccountError("duplicate");
  return result.rows[0];
}

export async function findDemoAccount(
  db: Pick<Pool, "query">,
  email: string,
  password: string
) {
  const result = await db.query<DemoAccountRow>(
    `SELECT id, email, display_name, password_hash FROM fstudent_demo.accounts WHERE email = $1`,
    [email]
  );
  const row = result.rows[0];
  if (!(await verifyDemoPassword(password, row?.password_hash)) || !row) {
    throw new DemoAccountError("invalid");
  }
  return { id: row.id, email: row.email, display_name: row.display_name };
}

let pool: Pool | undefined;

function getDemoPool() {
  const connectionString = process.env.DEMO_DATABASE_URL?.trim();
  if (!demoAuthEnabled() || !connectionString) throw new DemoAccountError("unavailable");
  let withTls = connectionString;
  if (process.env.VERCEL === "1") {
    const url = new URL(connectionString);
    if (
      !["postgres:", "postgresql:"].includes(url.protocol) ||
      !url.hostname ||
      ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)
    ) {
      throw new DemoAccountError("unavailable");
    }
    url.searchParams.delete("uselibpqcompat");
    url.searchParams.set("sslmode", "verify-full");
    withTls = url.toString();
  }
  if (!pool) {
    pool = new Pool({
      connectionString: withTls,
      max: 2,
      connectionTimeoutMillis: 3500,
      idleTimeoutMillis: 10000,
      query_timeout: 3500,
    });
    // Do not log driver errors: database messages can contain connection/account details.
    pool.on("error", () => {});
  }
  return pool;
}

function requestFingerprint(headers: Pick<Headers, "get">) {
  const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;
  if (!secret) throw new DemoAccountError("unavailable");
  const ip =
    process.env.VERCEL === "1"
      ? headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()
      : "local";
  return createHmac("sha256", secret)
    .update(ip?.slice(0, 100) || "unknown")
    .digest("hex");
}

export async function registerDemoAccount(
  input: DemoSignupInput,
  headers: Pick<Headers, "get">
) {
  if (!demoAuthEnabled()) throw new DemoAccountError("unavailable");
  const values = parseDemoSignup(input);
  const db = getDemoPool();
  await consumeDemoAttempt(db, "signup", requestFingerprint(headers));
  return insertDemoAccount(db, values);
}

export async function authenticateDemoAccount(
  email: string,
  password: string,
  headers: Headers
) {
  if (!demoAuthEnabled()) throw new DemoAccountError("unavailable");
  const db = getDemoPool();
  await consumeDemoAttempt(db, "login", requestFingerprint(headers));
  return findDemoAccount(db, email, password);
}
