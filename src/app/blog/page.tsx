import { Blog } from "@/src/components/Blog";
import { supabaseAdmin } from "@/lib/supabase";

export const revalidate = 0;

export default async function BlogPage() {
  const { data: posts } = await supabaseAdmin
    .from("posts")
    .select("*")
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  return <Blog initialPosts={posts || []} />;
}
