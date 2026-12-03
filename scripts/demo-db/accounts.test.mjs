import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { Pool } from "pg";
import {
  consumeDemoAttempt,
  findDemoAccount,
  insertDemoAccount,
  makeDemoPasswordHash,
  parseDemoSignup,
  verifyDemoPassword,
} from "../../src/lib/demo-auth/accounts.ts";

const password = "LocalTestOnly!42";

test("demo signup accepts only fictional email addresses, normalizes names, reserves sample login", () => {
  assert.deepEqual(
    parseDemoSignup({
      name: "  Demo   Person ",
      email: " REVIEWER@EXAMPLE.ORG ",
      password,
    }),
    { name: "Demo Person", email: "reviewer@example.org", password }
  );
  assert.throws(
    () => parseDemoSignup({ name: "Real Name", email: "reviewer@gmail.com", password }),
    { code: "invalid" }
  );
  assert.throws(
    () => parseDemoSignup({ name: "Sample", email: "student@example.com", password }),
    { code: "duplicate" }
  );
  assert.throws(
    () =>
      parseDemoSignup({ name: "Sample", email: "short@example.com", password: "12345" }),
    { code: "invalid" }
  );
  assert.throws(
    () =>
      parseDemoSignup({
        name: "Sample",
        email: "short@example.com",
        password: "💡".repeat(75),
      }),
    { code: "invalid" }
  );
});

test("scrypt uses per-account salts and rejects wrong passwords and missing records", async () => {
  const first = await makeDemoPasswordHash(password);
  const second = await makeDemoPasswordHash(password);
  assert.notEqual(first, second);
  assert.doesNotMatch(first, /LocalTestOnly/);
  assert.equal(await verifyDemoPassword(password, first), true);
  assert.equal(await verifyDemoPassword("not correct", first), false);
  assert.equal(await verifyDemoPassword(password, undefined), false);
});

const runPg = process.env.FSTUDENT_TEST_LOOPBACK_DATABASE === "1";
test(
  "loopback PostgreSQL persists independent accounts and bounds attempts",
  { skip: !runPg },
  async () => {
    // This is the disposable local test port only. Deliberately ignore DEMO_DATABASE_URL.
    const pool = new Pool({
      connectionString: "postgres://postgres@127.0.0.1:55438/postgres?sslmode=disable",
      max: 1,
    });
    try {
      await pool.query(
        await readFile(new URL("./001-demo-auth.sql", import.meta.url), "utf8")
      );
      assert.deepEqual(
        (await pool.query("SELECT email FROM fstudent_demo.accounts")).rows,
        []
      );
      const one = await insertDemoAccount(
        pool,
        parseDemoSignup({ name: "Demo One", email: "one@example.org", password })
      );
      const two = await insertDemoAccount(
        pool,
        parseDemoSignup({
          name: "Demo Two",
          email: "two@example.org",
          password: "Different!Password",
        })
      );
      assert.notEqual(one.id, two.id);
      assert.deepEqual(await findDemoAccount(pool, one.email, password), one);
      await assert.rejects(() => findDemoAccount(pool, two.email, password), {
        code: "invalid",
      });
      await assert.rejects(
        () =>
          insertDemoAccount(
            pool,
            parseDemoSignup({ name: "Again", email: one.email, password })
          ),
        { code: "duplicate" }
      );
      const data = (
        await pool.query(
          "SELECT password_hash FROM fstudent_demo.accounts ORDER BY email"
        )
      ).rows;
      assert.equal(data.length, 2);
      assert.equal(
        data.every(({ password_hash }) =>
          /^scrypt1:[a-f0-9]{32}:[a-f0-9]{64}$/.test(password_hash)
        ),
        true
      );
      for (let i = 0; i < 8; i++)
        await consumeDemoAttempt(pool, "signup", "a".repeat(64));
      await assert.rejects(() => consumeDemoAttempt(pool, "signup", "a".repeat(64)), {
        code: "try_later",
      });
      await pool.query(
        "UPDATE fstudent_demo.auth_limits SET window_started = now() - interval '16 minutes'"
      );
      await consumeDemoAttempt(pool, "signup", "a".repeat(64));
    } finally {
      await pool.end();
    }
  }
);
