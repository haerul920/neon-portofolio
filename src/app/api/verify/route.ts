import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");

  if (!token) {
    return NextResponse.redirect(
      new URL("/verify?status=error&message=Missing token", req.url)
    );
  }

  try {
    // Find subscriber with this token
    const { data: subscriber } = await supabaseAdmin
      .from("subscribers")
      .select("id")
      .eq("verification_token", token)
      .single();

    if (!subscriber) {
      return NextResponse.redirect(
        new URL("/verify?status=error&message=Invalid token", req.url)
      );
    }

    // Update verified status
    const { error } = await supabaseAdmin
      .from("subscribers")
      .update({ is_verified: true, verification_token: null })
      .eq("id", subscriber.id);

    if (error) throw error;

    return NextResponse.redirect(new URL("/verify?status=success", req.url));
  } catch (error) {
    console.error("Verification error:", error);
    return NextResponse.redirect(
      new URL("/verify?status=error&message=Verification failed", req.url)
    );
  }
}
