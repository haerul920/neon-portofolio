import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const { path } = await req.json();
    const userAgent = req.headers.get("user-agent") || "unknown";

    // In a real app, we might hash the IP to avoid duplicates per session
    // For now, we just record the hit
    const { error } = await supabase.from("site_visits").insert([
      {
        path,
        user_agent: userAgent,
        // ip_hash: ... (requires headers, omitted for simplicity)
      },
    ]);

    if (error) {
      console.error("Supabase error recording visit:", error);
      throw error;
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("API Error recording visit:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
