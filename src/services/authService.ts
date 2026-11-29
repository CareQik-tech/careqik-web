import type { OtpSendResponse, OtpVerifyResponse } from "../types/careqik";

const SIMULATED_DELAY_MS = 400;

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Sends a simulated OTP to an Indian mobile number.
 */
export const sendOtp = async (phone: string): Promise<OtpSendResponse> => {
  await delay(SIMULATED_DELAY_MS);

  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10) {
    throw new Error("Please enter a valid 10-digit Indian mobile number.");
  }

  return {
    success: true,
    message: "Verification code sent.",
    phone: digits.slice(-10),
  };
};

/**
 * Verifies a 4 to 6 digit OTP code and returns a mock session token.
 */
export const verifyOtp = async (
  phone: string,
  otp: string
): Promise<OtpVerifyResponse> => {
  await delay(SIMULATED_DELAY_MS);

  const cleanOtp = otp.trim();
  if (!/^\d{4,6}$/.test(cleanOtp)) {
    throw new Error("Please enter a valid 4 to 6 digit verification code.");
  }

  return {
    success: true,
    token: `careqik-mock-token-${Date.now()}`,
    user: {
      phone: phone.replace(/\D/g, "").slice(-10),
    },
  };
};
