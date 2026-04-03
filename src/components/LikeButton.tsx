"use client";

import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface LikeButtonProps {
  postId: string;
  initialLikes?: number;
}

export function LikeButton({ postId, initialLikes = 0 }: LikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [visitorId, setVisitorId] = useState("");

  useEffect(() => {
    // Initialize visitor ID
    let vid = localStorage.getItem("visitor_id");
    if (!vid) {
      vid = crypto.randomUUID();
      localStorage.setItem("visitor_id", vid);
    }
    setVisitorId(vid);

    // Fetch status
    fetch(`/api/blog/like?postId=${postId}&visitorId=${vid}`)
      .then((res) => res.json())
      .then((data) => {
        setLikes(data.likes);
        setLiked(data.liked);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching likes:", err);
        setLoading(false);
      });
  }, [postId]);

  const handleLike = async () => {
    if (loading) return;

    // Optimistic update
    const previousLiked = liked;
    const previousLikes = likes;

    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);

    try {
      const res = await fetch("/api/blog/like", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId, visitorId }),
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      // Sync with server
      setLikes(data.likes);
      setLiked(data.liked);
    } catch (error) {
      console.error("Error toggling like:", error);
      // Revert
      setLiked(previousLiked);
      setLikes(previousLikes);
      toast.error("Failed to update like");
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.button
        onClick={handleLike}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`relative p-4 rounded-full transition-all duration-300 ${
          liked
            ? "bg-red-500/20 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)]"
            : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
        }`}
      >
        <Heart
          size={32}
          className={`transition-all duration-300 ${
            liked ? "fill-current" : ""
          }`}
        />
        <AnimatePresence>
          {liked && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1.5, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-red-500 rounded-full -z-10"
            />
          )}
        </AnimatePresence>
      </motion.button>
      <div className="text-center">
        <span
          className={`text-lg font-bold ${
            liked ? "text-red-400" : "text-gray-300"
          }`}
        >
          {likes}
        </span>
        <span className="text-sm text-gray-500 ml-1">Likes</span>
      </div>
    </div>
  );
}
