"use client";

import { motion } from "framer-motion";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowRight, Calendar, User, Heart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

import { CATEGORY_COLORS } from "../../lib/utils";

export function Blog({ initialPosts = [] }: { initialPosts?: any[] }) {
  const [posts, setPosts] = useState<any[]>(initialPosts);

  return (
    <section className="min-h-screen flex items-center px-6 py-24 relative">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">
            Blog{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Posts
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Thoughts, tutorials, and insights on software engineering
            <span className="block mt-2 text-sm text-cyan-400 font-medium">
              {posts.length} Total Posts
            </span>
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => {
            const color = CATEGORY_COLORS[post.category] || "cyan";
            return (
              <Link
                href={`/blog/${post.slug}`}
                key={post.id}
                className="block group"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className={`glass-strong rounded-2xl overflow-hidden border border-${color}-400/30 group-hover:border-${color}-400/60 transition-all duration-300 h-full`}
                >
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium bg-${color}-500/80 text-white backdrop-blur-sm`}
                      >
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {post.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <User size={14} />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Heart size={14} className="text-red-400" />
                        {post.likes || 0}
                      </div>
                    </div>

                    <h3
                      className={`text-xl font-bold text-gray-200 mb-3 group-hover:text-${color}-400 transition-colors`}
                    >
                      {post.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div
                      className={`flex items-center gap-2 text-sm font-medium text-${color}-400 group-hover:text-${color}-300 transition-colors`}
                    >
                      Read More <ArrowRight size={16} />
                    </div>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
