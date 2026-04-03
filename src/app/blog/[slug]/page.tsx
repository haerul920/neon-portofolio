"use client";

import { notFound } from "next/navigation";
import { ImageWithFallback } from "@/src/components/figma/ImageWithFallback";
import { ShareButtons } from "@/src/components/ShareButtons";
import { Calendar, User, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { LikeButton } from "@/src/components/LikeButton";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

import { CATEGORY_COLORS } from "@/lib/utils";

export default function BlogPost({ params }: { params: { slug: string } }) {
  console.log("Rendering BlogPost, slug:", params?.slug);
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPost() {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("slug", params.slug)
        .single();

      if (error) {
        console.error("Error fetching post:", error);
        setLoading(false);
      } else {
        setPost(data);
        setLoading(false);
      }
    }

    fetchPost();
  }, [params.slug]);

  if (loading)
    return <div className="min-h-screen pt-32 px-6 text-white">Loading...</div>;
  if (!post) notFound();

  const color = CATEGORY_COLORS[post.category] || "cyan";

  return (
    <article className="min-h-screen pt-32 pb-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/blog"
          className={`inline-flex items-center gap-2 text-${color}-400 hover:text-${color}-300 transition-colors mb-8`}
        >
          <ArrowLeft size={20} /> Back to Blog
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className={`relative h-[400px] rounded-3xl overflow-hidden mb-12 border border-${color}-400/20`}
          >
            <ImageWithFallback
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="flex items-center gap-4 text-sm text-gray-300 mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium bg-${color}-500/80 text-white backdrop-blur-sm`}
                >
                  {post.category}
                </span>
                <div className="flex items-center gap-1">
                  <Calendar size={16} />
                  {post.date}
                </div>
                <div className="flex items-center gap-1">
                  <User size={16} />
                  {post.author}
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {post.title}
              </h1>
            </div>
          </div>

          <div className="prose prose-invert prose-lg max-w-none">
            <style jsx global>{`
              .prose iframe {
                width: 100%;
                aspect-ratio: 16 / 9;
                border-radius: 0.75rem;
              }
              .prose img {
                border-radius: 0.75rem;
              }
              .prose a {
                color: #22d3ee;
                text-decoration: none;
              }
              .prose a:hover {
                text-decoration: underline;
              }
              .file-attachment {
                text-decoration: none !important;
                margin: 2rem 0;
              }
              .file-attachment a {
                text-decoration: none !important;
              }
              .file-attachment span {
                color: inherit;
              }
            `}</style>
            <div dangerouslySetInnerHTML={{ __html: post.content || "" }} />
          </div>

          <div className="mt-16 mb-12 flex justify-center">
            <LikeButton postId={post.id} initialLikes={post.likes} />
          </div>

          <ShareButtons
            title={post.title}
            url={typeof window !== "undefined" ? window.location.href : ""}
          />
        </motion.div>
      </div>
    </article>
  );
}
