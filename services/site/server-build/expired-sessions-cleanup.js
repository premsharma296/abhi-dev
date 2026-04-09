import { getEnv } from "../app/utils/env.server.ts";
import { getInstanceInfo } from "../app/utils/litefs-js.server.ts";
import {
  deleteExpiredSessions,
  deleteExpiredVerifications
} from "../app/utils/prisma.server.ts";
const DAY_MS = 1e3 * 60 * 60 * 24;
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function scheduleExpiredDataCleanup({
  intervalMs = DAY_MS,
  startupDelayMs = randomInt(3e4, 5 * 6e4),
  enabled
} = {}) {
  const resolvedEnabled = enabled ?? getEnv().EXPIRED_SESSIONS_CLEANUP_DISABLED !== "true";
  if (!resolvedEnabled) {
    return {
      stop: async () => {
      },
      runNow: async () => {
      }
    };
  }
  let stopped = false;
  let runningPromise = null;
  let timeoutId = null;
  let intervalId = null;
  const runNow = async (reason = "manual") => {
    if (runningPromise)
      return runningPromise;
    if (stopped)
      return;
    runningPromise = (async () => {
      try {
        const { currentIsPrimary, currentInstance, primaryInstance } = await getInstanceInfo();
        if (!currentIsPrimary)
          return;
        const deletedSessionsCount = await deleteExpiredSessions();
        const deletedVerificationsCount = await deleteExpiredVerifications();
        if (deletedSessionsCount > 0 || deletedVerificationsCount > 0) {
          console.info(
            `expired-data-cleanup: deleted ${deletedSessionsCount} expired sessions and ${deletedVerificationsCount} expired verifications (${reason})`,
            {
              currentInstance,
              primaryInstance
            }
          );
        }
      } catch (error) {
        console.error(`expired-data-cleanup: failed (${reason})`, error);
      } finally {
        runningPromise = null;
      }
    })();
    return runningPromise;
  };
  timeoutId = setTimeout(() => {
    timeoutId = null;
    void runNow("startup");
    intervalId = setInterval(() => {
      void runNow("interval");
    }, intervalMs);
    intervalId.unref?.();
  }, startupDelayMs);
  timeoutId.unref?.();
  return {
    async stop() {
      stopped = true;
      if (timeoutId)
        clearTimeout(timeoutId);
      if (intervalId)
        clearInterval(intervalId);
      timeoutId = null;
      intervalId = null;
      if (runningPromise)
        await runningPromise;
    },
    runNow
  };
}
export {
  scheduleExpiredDataCleanup
};
//# sourceMappingURL=expired-sessions-cleanup.js.map
