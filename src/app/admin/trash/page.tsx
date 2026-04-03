"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import {
  Trash2,
  RefreshCw,
  XCircle,
  FileText,
  Folder,
  Trophy,
} from "lucide-react";
import { useToast } from "@/src/components/ToastProvider";

interface TrashItem {
  id: string;
  title: string;
  type: "BLOG" | "PROJECT" | "ACHIEVEMENT";
  deleted_at: string;
}

export default function TrashPage() {
  const [items, setItems] = useState<TrashItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchTrash();
  }, []);

  const fetchTrash = async () => {
    try {
      setLoading(true);
      const [blogs, projects, achievements] = await Promise.all([
        supabase
          .from("posts")
          .select("id, title, deleted_at")
          .not("deleted_at", "is", null),
        supabase
          .from("projects")
          .select("id, title, deleted_at")
          .not("deleted_at", "is", null),
        supabase
          .from("achievements")
          .select("id, title, deleted_at")
          .not("deleted_at", "is", null),
      ]);

      const allItems: TrashItem[] = [
        ...(blogs.data?.map((b) => ({ ...b, type: "BLOG" as const })) || []),
        ...(projects.data?.map((p) => ({ ...p, type: "PROJECT" as const })) ||
          []),
        ...(achievements.data?.map((a) => ({
          ...a,
          type: "ACHIEVEMENT" as const,
        })) || []),
      ].sort(
        (a, b) =>
          new Date(b.deleted_at).getTime() - new Date(a.deleted_at).getTime()
      );

      setItems(allItems);
    } catch (error) {
      console.error("Error fetching trash:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async (item: TrashItem) => {
    toast.custom("Restore this item?", {
      action: {
        label: "Restore",
        onClick: async () => {
          try {
            const table =
              item.type === "BLOG"
                ? "posts"
                : item.type === "PROJECT"
                ? "projects"
                : "achievements";

            const { error } = await supabase
              .from(table)
              .update({ deleted_at: null })
              .eq("id", item.id);

            if (error) throw error;

            // Log to history
            await supabase.from("admin_history").insert([
              {
                action: "RESTORE",
                entity_type: item.type,
                entity_id: item.id,
                details: { title: item.title },
              },
            ]);

            toast.success("Item restored successfully");
            fetchTrash();
          } catch (error) {
            console.error("Error restoring item:", error);
            toast.error("Failed to restore item");
          }
        },
      },
    });
  };

  const handlePermanentDelete = async (item: TrashItem) => {
    toast.custom("Permanently delete this item?", {
      action: {
        label: "Delete Forever",
        onClick: async () => {
          try {
            const table =
              item.type === "BLOG"
                ? "posts"
                : item.type === "PROJECT"
                ? "projects"
                : "achievements";

            const { error } = await supabase
              .from(table)
              .delete()
              .eq("id", item.id);

            if (error) throw error;

            // Log to history
            await supabase.from("admin_history").insert([
              {
                action: "PERMANENT_DELETE",
                entity_type: item.type,
                entity_id: item.id,
                details: { title: item.title },
              },
            ]);

            toast.success("Item deleted permanently");
            fetchTrash();
          } catch (error) {
            console.error("Error deleting item:", error);
            toast.error("Failed to delete item");
          }
        },
      },
    });
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "BLOG":
        return <FileText size={16} />;
      case "PROJECT":
        return <Folder size={16} />;
      case "ACHIEVEMENT":
        return <Trophy size={16} />;
      default:
        return <FileText size={16} />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-xl bg-red-500/10 text-red-400">
          <Trash2 size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-white">Trash</h1>
          <p className="text-gray-400">Restore or permanently delete items</p>
        </div>
      </div>

      <div className="space-y-4">
        {items.length === 0 ? (
          <div className="text-center py-12 text-gray-500">Trash is empty</div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="glass p-4 rounded-xl flex items-center justify-between gap-4 hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-lg bg-white/5 text-gray-400">
                  {getTypeIcon(item.type)}
                </div>
                <div>
                  <h3 className="text-white font-medium">{item.title}</h3>
                  <p className="text-xs text-gray-500">
                    Deleted: {new Date(item.deleted_at).toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleRestore(item)}
                  className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                  title="Restore"
                >
                  <RefreshCw size={18} />
                </button>
                <button
                  onClick={() => handlePermanentDelete(item)}
                  className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                  title="Delete Forever"
                >
                  <XCircle size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
