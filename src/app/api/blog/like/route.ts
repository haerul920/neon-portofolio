import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const { postId, visitorId } = await req.json();

    if (!postId || !visitorId) {
      return NextResponse.json(
        { error: "Post ID and Visitor ID are required" },
        { status: 400 }
      );
    }

    // Check if like exists
    const { data: existingLike, error: checkError } = await supabaseAdmin
      .from("post_likes")
      .select("id")
      .eq("post_id", postId)
      .eq("visitor_id", visitorId)
      .single();

    if (checkError && checkError.code !== "PGRST116") {
      throw checkError;
    }

    let liked = false;
    let change = 0;

    if (existingLike) {
      // Unlike
      const { error: deleteError } = await supabaseAdmin
        .from("post_likes")
        .delete()
        .eq("id", existingLike.id);

      if (deleteError) throw deleteError;
      change = -1;
      liked = false;
    } else {
      // Like
      const { error: insertError } = await supabaseAdmin
        .from("post_likes")
        .insert([{ post_id: postId, visitor_id: visitorId }]);

      if (insertError) throw insertError;
      change = 1;
      liked = true;
    }

    // Update posts table count (atomic update ideally, but simple increment here)
    // We can use rpc if available, but for now we'll fetch and update or just rely on the client to refetch.
    // Better: use rpc 'increment_likes' if we had it.
    // Fallback: Fetch current, update. Race condition possible but acceptable for this scale.

    // Actually, let's try to get the current count first.
    const { data: post } = await supabaseAdmin
      .from("posts")
      .select("likes")
      .eq("id", postId)
      .single();

    const currentLikes = post?.likes || 0;
    const newLikes = Math.max(0, currentLikes + change);

    await supabaseAdmin
      .from("posts")
      .update({ likes: newLikes })
      .eq("id", postId);

    return NextResponse.json({ liked, likes: newLikes });
  } catch (error: any) {
    console.error("Error in like API:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process like" },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const postId = searchParams.get("postId");
  const visitorId = searchParams.get("visitorId");

  if (!postId) {
    return NextResponse.json({ error: "Post ID is required" }, { status: 400 });
  }

  try {
    // Get total likes
    const { data: post } = await supabaseAdmin
      .from("posts")
      .select("likes")
      .eq("id", postId)
      .single();

    let liked = false;

    if (visitorId) {
      const { data: like } = await supabaseAdmin
        .from("post_likes")
        .select("id")
        .eq("post_id", postId)
        .eq("visitor_id", visitorId)
        .single();

      if (like) liked = true;
    }

    return NextResponse.json({ likes: post?.likes || 0, liked });
  } catch (error) {
    console.error("Error fetching like status:", error);
    return NextResponse.json({ likes: 0, liked: false });
  }
}
