"use client";

import {
  Link as LinkIcon,
  Linkedin,
  Twitter,
  Instagram,
  MessageCircle,
  Check,
} from "lucide-react";
import { useState } from "react";

interface ShareButtonsProps {
  title: string;
  url: string;
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = (platform: string) => {
    switch (platform) {
      case "copy":
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        break;
      case "whatsapp":
        window.open(
          `https://wa.me/?text=${encodeURIComponent(title + " " + url)}`,
          "_blank"
        );
        break;
      case "twitter":
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(
            title
          )}&url=${encodeURIComponent(url)}`,
          "_blank"
        );
        break;
      case "linkedin":
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
            url
          )}`,
          "_blank"
        );
        break;
      case "instagram":
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        window.open("https://instagram.com", "_blank");
        break;
    }
  };

  return (
    <div className="mt-12 pt-8 border-t border-white/10">
      <h3 className="text-xl font-bold text-white mb-6">Share this post</h3>
      <div className="flex flex-wrap gap-4">
        <button
          onClick={() => handleShare("copy")}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors border border-white/10"
        >
          {copied ? (
            <Check size={18} className="text-green-400" />
          ) : (
            <LinkIcon size={18} />
          )}
          <span>{copied ? "Copied!" : "Copy Link"}</span>
        </button>

        <button
          onClick={() => handleShare("whatsapp")}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] transition-colors border border-[#25D366]/20"
        >
          <MessageCircle size={18} />
          <span>WhatsApp</span>
        </button>

        <button
          onClick={() => handleShare("twitter")}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1DA1F2]/10 hover:bg-[#1DA1F2]/20 text-[#1DA1F2] transition-colors border border-[#1DA1F2]/20"
        >
          <Twitter size={18} />
          <span>X (Twitter)</span>
        </button>

        <button
          onClick={() => handleShare("linkedin")}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0A66C2]/10 hover:bg-[#0A66C2]/20 text-[#0A66C2] transition-colors border border-[#0A66C2]/20"
        >
          <Linkedin size={18} />
          <span>LinkedIn</span>
        </button>

        <button
          onClick={() => handleShare("instagram")}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E4405F]/10 hover:bg-[#E4405F]/20 text-[#E4405F] transition-colors border border-[#E4405F]/20"
        >
          <Instagram size={18} />
          <span>Instagram</span>
        </button>
      </div>
    </div>
  );
}
