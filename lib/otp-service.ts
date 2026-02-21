/**
 * ⚠️ TEMP DEV-ONLY OTP SERVICE
 * Backend OTP will replace this.
 */

const DUMMY_OTP = "123456";

export function generateOtp(email: string) {
  console.log(`🔐 DEV OTP for ${email}: ${DUMMY_OTP}`);
  return true;
}

export function verifyOtp(_: string, otp: string) {
  return otp === DUMMY_OTP;
}
