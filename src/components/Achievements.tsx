"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export function Achievements({
  initialAchievements = [],
}: {
  initialAchievements?: any[];
}) {
  const [achievements, setAchievements] = useState<any[]>(initialAchievements);

  const getIcon = (iconName: string) => {
    const Icon = (LucideIcons as any)[iconName] || LucideIcons.Trophy;
    return Icon;
  };

  const handleDownload = async (
    e: React.MouseEvent,
    url: string,
    filename: string
  ) => {
    e.preventDefault();
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = filename || "download";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed:", error);
      window.open(url, "_blank");
    }
  };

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
            My{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Achievements
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Milestones and recognitions on my journey
            <span className="block mt-2 text-sm text-cyan-400 font-medium">
              {achievements.length} Total Achievements
            </span>
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((item, index) => {
            const Icon = getIcon(item.icon);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#0f172a] rounded-2xl overflow-hidden border border-white/5 hover:border-cyan-500/30 transition-all duration-300 group flex flex-col"
              >
                {/* Thumbnail Section */}
                <div className="relative h-48 bg-white/5 overflow-hidden">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-600">
                      <Icon size={48} />
                    </div>
                  )}
                  {/* Organization Badge */}
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-2">
                    <Icon size={14} className="text-cyan-400" />
                    <span className="text-xs font-medium text-gray-200">
                      {item.organization}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="mb-4">
                    <span className="text-xs text-cyan-400 mb-2 block">
                      {item.date}
                    </span>
                    <h3 className="text-lg font-bold text-white leading-tight group-hover:text-cyan-400 transition-colors">
                      {item.title}
                    </h3>
                  </div>

                  {item.description && (
                    <p className="text-sm text-gray-400 mb-6 line-clamp-2 flex-1">
                      {item.description}
                    </p>
                  )}

                  {/* Buttons */}
                  <div className="grid grid-cols-2 gap-3 mt-auto pt-4 border-t border-white/5">
                    {item.file ? (
                      <>
                        <a
                          href={item.file}
                          onClick={(e) =>
                            handleDownload(
                              e,
                              item.file,
                              `${item.title.replace(/\s+/g, "_")}_Proof`
                            )
                          }
                          className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#34D399] hover:bg-[#10B981] text-black text-sm font-bold transition-colors cursor-pointer"
                        >
                          Unduh
                        </a>
                        <a
                          href={item.file}
                          target="_blank"
                          className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-white/20 hover:bg-white/5 text-white text-sm font-medium transition-colors"
                        >
                          Lihat
                        </a>
                      </>
                    ) : (
                      <div className="col-span-2 text-center text-sm text-gray-500 py-2">
                        No document available
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
