"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import BlogPostForm from "../components/BlogPostForm";

export default function EditBlogPost({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPost() {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("id", params.id)
        .single();

      if (error) {
        console.error("Error fetching post:", error);
        router.push("/admin/blogs");
      } else {
        setPost(data);
      }
      setLoading(false);
    }

    fetchPost();
  }, [params.id, router]);

  if (loading) return <div className="text-white p-8">Loading...</div>;
  if (!post) return null;

  return <BlogPostForm initialData={post} isEditing={true} />;
}
