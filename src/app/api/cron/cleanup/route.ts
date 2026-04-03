import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    // Check for authorization header if you want to secure this route
    // const authHeader = request.headers.get('authorization');
    // if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    //   return new NextResponse('Unauthorized', { status: 401 });
    // }

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const thirtyDaysAgoIso = thirtyDaysAgo.toISOString();

    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);
    const ninetyDaysAgoIso = ninetyDaysAgo.toISOString();

    console.log(`Running cleanup...`);
    console.log(`Deleting trash older than: ${thirtyDaysAgoIso}`);
    console.log(`Deleting history older than: ${ninetyDaysAgoIso}`);

    // 1. Cleanup Trash (posts, projects, achievements)
    // Delete items where deleted_at is older than 30 days
    const tables = ["posts", "projects", "achievements"];
    const trashResults = await Promise.all(
      tables.map(async (table) => {
        const { count, error } = await supabaseAdmin
          .from(table)
          .delete({ count: "exact" })
          .lt("deleted_at", thirtyDaysAgoIso)
          .not("deleted_at", "is", null);

        if (error) {
          console.error(`Error cleaning up ${table}:`, error);
          return { table, count: 0, error: error.message };
        }
        return { table, count };
      })
    );

    // 2. Cleanup History
    // Delete logs older than 90 days
    const { count: historyCount, error: historyError } = await supabaseAdmin
      .from("admin_history")
      .delete({ count: "exact" })
      .lt("created_at", ninetyDaysAgoIso);

    if (historyError) {
      console.error("Error cleaning up history:", historyError);
    }

    return NextResponse.json({
      success: true,
      trash: trashResults,
      history: {
        count: historyCount,
        error: historyError?.message,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Cleanup job failed:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
