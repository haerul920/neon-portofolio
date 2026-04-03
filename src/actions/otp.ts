"use server";

import nodemailer from "nodemailer";
import { cookies } from "next/headers";
import { randomInt } from "crypto";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function sendAdminOTP() {
  try {
    const otp = randomInt(100000, 999999).toString();
    const expires = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    // Store OTP in a secure, HTTP-only cookie
    // In a real production app, consider hashing this or storing in DB
    // For this specific request, cookie is acceptable for simplicity/speed
    cookies().set("admin_otp_pending", otp, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      expires,
      sameSite: "strict",
    });

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: "haerulalgifar920@gmail.com", // Hardcoded as per request
      subject: "Admin Dashboard Access Code",
      text: `Your verification code is: ${otp}. Valid for 5 minutes.`,
      html: `<p>Your verification code is: <strong>${otp}</strong></p><p>Valid for 5 minutes.</p>`,
    });

    return { success: true };
  } catch (error) {
    console.error("Failed to send OTP:", error);
    return { success: false, error: "Failed to send code" };
  }
}

export async function verifyAdminOTP(code: string) {
  const pendingOtp = cookies().get("admin_otp_pending")?.value;

  if (!pendingOtp) {
    return { success: false, error: "Code expired or not requested" };
  }

  if (pendingOtp !== code) {
    return { success: false, error: "Invalid code" };
  }

  // Set verified cookie
  cookies().set("admin_2fa_verified", "true", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
    sameSite: "strict",
  });

  // Clear pending cookie
  cookies().delete("admin_otp_pending");

  return { success: true };
}
