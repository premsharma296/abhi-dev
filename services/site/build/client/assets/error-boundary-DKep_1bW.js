import { jsx, jsxs } from "react/jsx-runtime";
import { useParams, isRouteErrorResponse } from "react-router";
import { u as useCapturedRouteError } from "./misc-react-C2uRIOc8.js";
import { i as getErrorMessage } from "./misc-FrBARr7d.js";
function GeneralErrorBoundary({
  defaultStatusHandler = ({ error }) => /* @__PURE__ */ jsxs("p", { children: [
    error.status,
    " ",
    error.data
  ] }),
  statusHandlers,
  unexpectedErrorHandler = (error) => /* @__PURE__ */ jsx("p", { children: getErrorMessage(error) })
}) {
  const error = useCapturedRouteError();
  const params = useParams();
  if (typeof document !== "undefined") {
    console.error(error);
  }
  if (isRouteErrorResponse(error)) {
    const handler = statusHandlers?.[error.status] ?? defaultStatusHandler;
    return /* @__PURE__ */ jsx("div", { className: "container mx-auto flex items-center justify-center p-4 lg:p-20", children: handler({ error, params }) });
  }
  return /* @__PURE__ */ jsx("div", { className: "container mx-auto flex items-center justify-center p-4 lg:p-20", children: unexpectedErrorHandler(error) });
}
export {
  GeneralErrorBoundary as G
};
//# sourceMappingURL=error-boundary-DKep_1bW.js.map
