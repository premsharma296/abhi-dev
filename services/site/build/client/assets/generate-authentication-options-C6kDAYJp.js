import { generateAuthenticationOptions } from "@simplewebauthn/server";
import { data } from "react-router";
import { g as getWebAuthnConfig, p as passkeyCookie } from "./webauthn.server-BS0Q3EyX.js";
import "zod";
import "./env.server-ZY72TWmb.js";
import "./misc-FrBARr7d.js";
import "date-fns";
async function action({
  request
}) {
  const config = getWebAuthnConfig(request);
  const options = await generateAuthenticationOptions({
    rpID: config.rpID,
    userVerification: config.authenticatorSelection.userVerification
  });
  const cookieHeader = await passkeyCookie.serialize({
    challenge: options.challenge
  });
  return data({
    options
  }, {
    headers: {
      "Set-Cookie": cookieHeader
    }
  });
}
export {
  action
};
//# sourceMappingURL=generate-authentication-options-C6kDAYJp.js.map
