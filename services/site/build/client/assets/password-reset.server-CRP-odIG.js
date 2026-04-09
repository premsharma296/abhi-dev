import "litefs-js";
import { ensurePrimary } from "litefs-js/remix";
import { j as getDomainUrl, k as isResponse } from "./misc-FrBARr7d.js";
import { prisma } from "./prisma.server-D3ywbPCT.js";
import { a as sendPasswordResetEmail } from "./send-email.server-CJcSkZNj.js";
import { c as createVerification } from "./verification.server-Bj16Ic_9.js";
async function createAndSendPasswordResetVerificationEmail({
  emailAddress,
  team,
  request
}) {
  const domainUrl = getDomainUrl(request);
  let verificationId = null;
  try {
    const { verification, code } = await createVerification({
      type: "PASSWORD_RESET",
      target: emailAddress
    });
    verificationId = verification.id;
    const verificationUrl = new URL("/reset-password", domainUrl);
    verificationUrl.searchParams.set("verification", verification.id);
    verificationUrl.searchParams.set("code", code);
    await sendPasswordResetEmail({
      emailAddress,
      verificationCode: code,
      verificationUrl: verificationUrl.toString(),
      domainUrl,
      team
    });
  } catch (error) {
    if (isResponse(error)) throw error;
    if (verificationId) {
      try {
        await ensurePrimary();
        await prisma.verification.delete({ where: { id: verificationId } });
      } catch (cleanupError) {
        console.error(
          "Failed to cleanup verification after password reset email failure",
          cleanupError
        );
      }
    }
    console.error("Failed to send password reset email", error);
  }
}
export {
  createAndSendPasswordResetVerificationEmail as c
};
//# sourceMappingURL=password-reset.server-CRP-odIG.js.map
