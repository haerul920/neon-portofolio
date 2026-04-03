export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const visitsRange = searchParams.get("visitsRange") || "7d";
    const contentRange = searchParams.get("contentRange") || "7d";

    // --- Lazy Cleanup ---
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    // Cleanup history > 90 days
    await supabaseAdmin
      .from("admin_history")
      .delete()
      .lt("created_at", ninetyDaysAgo.toISOString());

    // Cleanup trash > 30 days
    await Promise.all([
      supabaseAdmin
        .from("posts")
        .delete()
        .not("deleted_at", "is", null)
        .lt("deleted_at", thirtyDaysAgo.toISOString()),
      supabaseAdmin
        .from("projects")
        .delete()
        .not("deleted_at", "is", null)
        .lt("deleted_at", thirtyDaysAgo.toISOString()),
      supabaseAdmin
        .from("achievements")
        .delete()
        .not("deleted_at", "is", null)
        .lt("deleted_at", thirtyDaysAgo.toISOString()),
    ]);

    // --- Fetch Stats ---
    const { count: blogsCount } = await supabaseAdmin
      .from("posts")
      .select("*", { count: "exact", head: true })
      .is("deleted_at", null);

    const { count: projectsCount } = await supabaseAdmin
      .from("projects")
      .select("*", { count: "exact", head: true })
      .is("deleted_at", null);

    const { count: achievementsCount } = await supabaseAdmin
      .from("achievements")
      .select("*", { count: "exact", head: true })
      .is("deleted_at", null);

    const { count: subscribersCount } = await supabaseAdmin
      .from("subscribers")
      .select("*", { count: "exact", head: true });

    const { count: visitsCount } = await supabaseAdmin
      .from("site_visits")
      .select("*", { count: "exact", head: true });

    // Calculate total likes
    const { data: postsWithLikes } = await supabaseAdmin
      .from("posts")
      .select("likes")
      .is("deleted_at", null);

    const totalLikes =
      postsWithLikes?.reduce((sum, post) => sum + (post.likes || 0), 0) || 0;

    // --- Fetch Graph Data ---
    const getStartDate = (range: string) => {
      const date = new Date();
      switch (range) {
        case "7d":
          date.setDate(date.getDate() - 7);
          break;
        case "1m":
          date.setMonth(date.getMonth() - 1);
          break;
        case "3m":
          date.setMonth(date.getMonth() - 3);
          break;
        case "1y":
          date.setFullYear(date.getFullYear() - 1);
          break;
        case "3y":
          date.setFullYear(date.getFullYear() - 3);
          break;
        case "5y":
          date.setFullYear(date.getFullYear() - 5);
          break;
        default:
          date.setDate(date.getDate() - 7);
      }
      return date;
    };

    const visitsStartDate = getStartDate(visitsRange);
    const contentStartDate = getStartDate(contentRange);

    const [
      visitsData,
      subscribersData,
      blogsData,
      projectsData,
      achievementsData,
      likesData,
    ] = await Promise.all([
      supabaseAdmin
        .from("site_visits")
        .select("created_at")
        .gte("created_at", visitsStartDate.toISOString()),
      supabaseAdmin
        .from("subscribers")
        .select("created_at")
        .gte("created_at", visitsStartDate.toISOString()),
      supabaseAdmin
        .from("posts")
        .select("created_at")
        .is("deleted_at", null)
        .gte("created_at", contentStartDate.toISOString()),
      supabaseAdmin
        .from("projects")
        .select("created_at")
        .is("deleted_at", null)
        .gte("created_at", contentStartDate.toISOString()),
      supabaseAdmin
        .from("achievements")
        .select("created_at")
        .is("deleted_at", null)
        .gte("created_at", contentStartDate.toISOString()),
      supabaseAdmin
        .from("post_likes")
        .select("created_at")
        .gte("created_at", visitsStartDate.toISOString()),
    ]);

    // Fetch recent subscribers for the list
    const { data: recentSubscribers } = await supabaseAdmin
      .from("subscribers")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10);

    return NextResponse.json({
      stats: {
        blogs: blogsCount || 0,
        projects: projectsCount || 0,
        achievements: achievementsCount || 0,
        subscribers: subscribersCount || 0,
        visits: visitsCount || 0,
        likes: totalLikes,
      },
      subscribers: recentSubscribers || [],
      graphs: {
        visits: visitsData.data || [],
        subscribers: subscribersData.data || [],
        blogs: blogsData.data || [],
        projects: projectsData.data || [],
        achievements: achievementsData.data || [],
        likes: likesData.data || [],
      },
    });
  } catch (error: any) {
    console.error("Error fetching admin stats:", error);
    return NextResponse.json(
      { error: error.message || "Something went wrong" },
      { status: 500 },
    );
  }
}
