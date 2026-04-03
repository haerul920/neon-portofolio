import { Achievements } from "@/src/components/Achievements";
import { supabaseAdmin } from "@/lib/supabase";

export const revalidate = 0;

export default async function AchievementsPage() {
  const { data: achievements } = await supabaseAdmin
    .from("achievements")
    .select("*")
    .is("deleted_at", null)
    .order("date", { ascending: false });

  return <Achievements initialAchievements={achievements || []} />;
}
