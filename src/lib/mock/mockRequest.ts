import { USE_MOCK } from "@/configs/global";

const DEFAULT_DELAY_MS = 180;

export const isMockEnabled = (): boolean => USE_MOCK;

export const mockDelay = (ms: number = DEFAULT_DELAY_MS): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

/** Resolve a typed mock payload with a short delay so loading states still run. */
export async function resolveMock<T>(data: T, delayMs: number = DEFAULT_DELAY_MS): Promise<T> {
  await mockDelay(delayMs);
  return data;
}
