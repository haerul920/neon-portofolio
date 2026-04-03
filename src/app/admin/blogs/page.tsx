"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Edit, Trash2 } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/src/components/ToastProvider";

export default function BlogList() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .is("deleted_at", null)
      .order("created_at", { ascending: false });

    if (error) console.error("Error fetching posts:", error);
    else setPosts(data || []);
    setLoading(false);
  }

  async function deletePost(id: string) {
    toast.custom("Are you sure you want to move this post to trash?", {
      action: {
        label: "Delete",
        onClick: async () => {
          const post = posts.find((p) => p.id === id);

          const { error } = await supabase
            .from("posts")
            .update({ deleted_at: new Date().toISOString() })
            .eq("id", id);

          if (error) {
            console.error("Error deleting post:", error);
            toast.error("Failed to delete post");
          } else {
            // Log to history
            await supabase.from("admin_history").insert([
              {
                action: "DELETE",
                entity_type: "BLOG",
                entity_id: id,
                details: { title: post?.title },
              },
            ]);
            toast.success("Post moved to trash");
            fetchPosts();
          }
        },
      },
    });
  }

  if (loading) return <div className="text-white">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
          Manage Blogs
        </h1>
        <Link
          href="/admin/blogs/new"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-white transition-colors"
        >
          <Plus size={20} /> New Post
        </Link>
      </div>

      <div className="glass rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-gray-400">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Slug</th>
              <th className="p-4">Category</th>
              <th className="p-4">Date</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {posts.map((post) => (
              <tr key={post.id} className="hover:bg-white/5 transition-colors">
                <td className="p-4 text-white font-medium">{post.title}</td>
                <td className="p-4 text-gray-400 text-sm">{post.slug}</td>
                <td className="p-4 text-gray-300">
                  <span className="px-2 py-1 rounded-full bg-white/10 text-xs">
                    {post.category}
                  </span>
                </td>
                <td className="p-4 text-gray-400 text-sm">{post.date}</td>
                <td className="p-4 text-right space-x-2">
                  <Link
                    href={`/admin/blogs/${post.id}`}
                    className="inline-block p-2 rounded-lg text-cyan-400 hover:bg-cyan-400/10 transition-colors"
                  >
                    <Edit size={18} />
                  </Link>
                  <button
                    onClick={() => deletePost(post.id)}
                    className="inline-block p-2 rounded-lg text-red-400 hover:bg-red-400/10 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr>
                <td colSpan={4} className="p-8 text-center text-gray-500">
                  No posts found. Create one to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
