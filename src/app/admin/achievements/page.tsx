"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Edit, Trash2, Trophy } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/src/components/ToastProvider";

export default function AchievementList() {
  const [achievements, setAchievements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchAchievements();
  }, []);

  async function fetchAchievements() {
    const { data, error } = await supabase
      .from("achievements")
      .select("*")
      .is("deleted_at", null)
      .order("created_at", { ascending: false });

    if (error) console.error("Error fetching achievements:", error);
    else setAchievements(data || []);
    setLoading(false);
  }

  async function deleteAchievement(id: string) {
    toast.custom("Are you sure you want to move this achievement to trash?", {
      action: {
        label: "Delete",
        onClick: async () => {
          const achievement = achievements.find((a) => a.id === id);

          const { error } = await supabase
            .from("achievements")
            .update({ deleted_at: new Date().toISOString() })
            .eq("id", id);

          if (error) {
            console.error("Error deleting achievement:", error);
            toast.error("Failed to delete achievement");
          } else {
            // Log to history
            await supabase.from("admin_history").insert([
              {
                action: "DELETE",
                entity_type: "ACHIEVEMENT",
                entity_id: id,
                details: { title: achievement?.title },
              },
            ]);
            toast.success("Achievement moved to trash");
            fetchAchievements();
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
          Manage Achievements
        </h1>
        <Link
          href="/admin/achievements/new"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-white transition-colors"
        >
          <Plus size={20} /> New Achievement
        </Link>
      </div>

      <div className="glass rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-gray-400">
            <tr>
              <th className="p-4">Thumbnail</th>
              <th className="p-4">Title</th>
              <th className="p-4">Date</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {achievements.map((achievement) => (
              <tr
                key={achievement.id}
                className="hover:bg-white/5 transition-colors"
              >
                <td className="p-4">
                  {achievement.image ? (
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-white/5">
                      <img
                        src={achievement.image}
                        alt={achievement.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-gray-500">
                      <Trophy size={20} />
                    </div>
                  )}
                </td>
                <td className="p-4 text-white font-medium">
                  {achievement.title}
                </td>
                <td className="p-4 text-gray-400 text-sm">
                  {achievement.date}
                </td>
                <td className="p-4 text-right space-x-2">
                  <Link
                    href={`/admin/achievements/${achievement.id}`}
                    className="inline-block p-2 rounded-lg text-cyan-400 hover:bg-cyan-400/10 transition-colors"
                  >
                    <Edit size={18} />
                  </Link>
                  <button
                    onClick={() => deleteAchievement(achievement.id)}
                    className="inline-block p-2 rounded-lg text-red-400 hover:bg-red-400/10 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {achievements.length === 0 && (
              <tr>
                <td colSpan={3} className="p-8 text-center text-gray-500">
                  No achievements found. Create one to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
