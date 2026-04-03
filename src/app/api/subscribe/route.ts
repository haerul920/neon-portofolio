import { supabaseAdmin } from "@/lib/supabase";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import crypto from "crypto";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Check if subscriber exists
    const { data: existingSubscriber } = await supabaseAdmin
      .from("subscribers")
      .select("*")
      .eq("email", email)
      .single();

    if (existingSubscriber && existingSubscriber.is_verified) {
      return NextResponse.json(
        { error: "You are already subscribed!" },
        { status: 409 }
      );
    }

    const verificationToken = crypto.randomBytes(32).toString("hex");
    const origin = request.headers.get("origin") || "http://localhost:3000";
    const verificationLink = `${origin}/api/verify?token=${verificationToken}`;

    // Upsert subscriber (update if exists but not verified, or insert new)
    const { error } = await supabaseAdmin.from("subscribers").upsert(
      {
        email,
        verification_token: verificationToken,
        is_verified: false,
        created_at: existingSubscriber
          ? existingSubscriber.created_at
          : new Date().toISOString(),
      },
      { onConflict: "email" }
    );

    if (error) {
      console.error("Subscription DB error:", error);
      return NextResponse.json(
        { error: "Failed to process subscription. Please try again." },
        { status: 500 }
      );
    }

    // Send verification email
    try {
      await transporter.sendMail({
        from: process.env.GMAIL_USER,
        to: email,
        subject: "Verify your subscription - Haerul Algifar",
        html: `
          <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 12px;">
            <div style="text-align: center; margin-bottom: 24px;">
              <h2 style="color: #06b6d4; margin: 0;">Confirm your subscription</h2>
            </div>
            
            <p style="color: #4b5563; line-height: 1.6; margin-bottom: 24px;">
              Thanks for subscribing! Please click the button below to verify your email address and start receiving updates.
            </p>

            <div style="text-align: center; margin-bottom: 32px;">
              <a href="${verificationLink}" style="display: inline-block; background: linear-gradient(to right, #06b6d4, #8b5cf6); color: white; text-decoration: none; padding: 12px 32px; border-radius: 9999px; font-weight: bold; transition: opacity 0.2s;">
                Verify Email
              </a>
            </div>
            
            <p style="color: #6b7280; font-size: 14px; margin-bottom: 0;">
              Or copy and paste this link into your browser:
              <br />
              <a href="${verificationLink}" style="color: #06b6d4;">${verificationLink}</a>
            </p>

            <div style="border-top: 1px solid #e5e7eb; padding-top: 24px; margin-top: 24px; text-align: center; color: #9ca3af; font-size: 12px;">
              <p>If you didn't request this, you can safely ignore this email.</p>
            </div>
          </div>
        `,
      });
    } catch (emailError) {
      console.error("Email sending error:", emailError);
      return NextResponse.json(
        { error: "Failed to send verification email." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "Verification email sent! Please check your inbox." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Subscription error:", error);
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
