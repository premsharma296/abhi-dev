import { nodeProfilingIntegration } from "@sentry/profiling-node";
import * as Sentry from "@sentry/react-router";
import { getEnv } from "../../app/utils/env.server.ts";
const localServerUtilsExtension = import.meta.url.includes("/server-build/") ? ".js" : ".ts";
const { isModernBrowserByUA } = await import(`./browser-support${localServerUtilsExtension}`);
function init() {
  const env = getEnv();
  Sentry.init({
    dsn: env.SENTRY_DSN,
    environment: env.NODE_ENV,
    tracesSampleRate: env.NODE_ENV === "production" ? 1 : 0,
    denyUrls: [
      /\/healthcheck/,
      // TODO: be smarter about the public assets...
      /\/build\//,
      /\/favicons\//,
      /\/images\//,
      /\/fonts\//,
      /\/apple-touch-.*/,
      /\/robots.txt/,
      /\/favicon.ico/,
      /\/site\.webmanifest/
    ],
    integrations: [
      Sentry.httpIntegration(),
      Sentry.prismaIntegration(),
      nodeProfilingIntegration()
    ],
    tracesSampler(samplingContext) {
      if (samplingContext.request?.url?.includes("/healthcheck")) {
        return 0;
      }
      return 1;
    },
    beforeSendTransaction(event) {
      if (event.request?.headers?.["x-healthcheck"] === "true") {
        return null;
      }
      const ua = event.request?.headers?.["user-agent"];
      if (!isModernBrowserByUA(typeof ua === "string" ? ua : void 0)) {
        return null;
      }
      return event;
    },
    ignoreErrors: [
      // Add any other errors you want to ignore
      "Request to /resources/lookout failed"
    ],
    beforeSend(event) {
      if (event.request?.url?.includes("/lookout")) {
        return null;
      }
      const ua = event.request?.headers?.["user-agent"];
      if (!isModernBrowserByUA(typeof ua === "string" ? ua : void 0)) {
        return null;
      }
      return event;
    }
  });
}
export {
  init
};
//# sourceMappingURL=monitoring.js.map
