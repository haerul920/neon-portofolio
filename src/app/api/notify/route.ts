import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function POST(req: Request) {
  try {
    const { title, type, link, description, image } = await req.json(); // type: 'Blog', 'Project', 'Achievement'

    // Fetch all subscribers
    const { data: subscribers, error } = await supabase
      .from("subscribers")
      .select("email");

    if (error) throw error;
    if (!subscribers || subscribers.length === 0) {
      return NextResponse.json({ message: "No subscribers to notify" });
    }

    const subject = `New ${type}: ${title}`;
    const html = `
      <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 12px;">
        <div style="text-align: center; margin-bottom: 24px;">
          <h2 style="color: #06b6d4; margin: 0;">New Content Alert! 🚀</h2>
          <p style="color: #6b7280; margin-top: 8px;">Fresh from the portfolio of Haerul Algifar</p>
        </div>
        
        ${
          image
            ? `<div style="margin-bottom: 24px; border-radius: 8px; overflow: hidden;">
                <img src="${image}" alt="${title}" style="width: 100%; height: auto; display: block;" />
               </div>`
            : ""
        }

        <div style="margin-bottom: 24px;">
          <h3 style="font-size: 24px; margin-bottom: 12px; color: #111827;">${title}</h3>
          <p style="color: #4b5563; line-height: 1.6; margin-bottom: 0;">
            ${
              description
                ? description.substring(0, 200) +
                  (description.length > 200 ? "..." : "")
                : "Check out this new update!"
            }
          </p>
        </div>

        <div style="text-align: center; margin-bottom: 32px;">
          <a href="${link}" style="display: inline-block; background: linear-gradient(to right, #06b6d4, #8b5cf6); color: white; text-decoration: none; padding: 12px 32px; border-radius: 9999px; font-weight: bold; transition: opacity 0.2s;">
            View ${type}
          </a>
        </div>

        <div style="border-top: 1px solid #e5e7eb; padding-top: 24px; text-align: center; color: #9ca3af; font-size: 12px;">
          <p>You received this email because you subscribed to updates from Haerul Algifar.</p>
          <p>© ${new Date().getFullYear()} Haerul Algifar. All rights reserved.</p>
        </div>
      </div>
    `;

    // Send emails in parallel
    const promises = subscribers.map((sub) =>
      transporter.sendMail({
        from: process.env.GMAIL_USER,
        to: sub.email,
        subject,
        html,
      })
    );

    await Promise.all(promises);

    return NextResponse.json({
      message: `Sent emails to ${subscribers.length} subscribers`,
    });
  } catch (error: any) {
    console.error("Email error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to send emails" },
      { status: 500 }
    );
  }
}
