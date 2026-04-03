"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import AchievementForm from "../components/AchievementForm";

export default function EditAchievement({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const [achievement, setAchievement] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAchievement() {
      const { data, error } = await supabase
        .from("achievements")
        .select("*")
        .eq("id", params.id)
        .single();

      if (error) {
        console.error("Error fetching achievement:", error);
        router.push("/admin/achievements");
      } else {
        setAchievement(data);
      }
      setLoading(false);
    }

    fetchAchievement();
  }, [params.id, router]);

  if (loading) return <div className="text-white p-8">Loading...</div>;
  if (!achievement) return null;

  return <AchievementForm initialData={achievement} isEditing={true} />;
}
