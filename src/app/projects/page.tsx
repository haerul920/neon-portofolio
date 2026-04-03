import { Projects } from "@/src/components/Projects";
import { supabaseAdmin } from "@/lib/supabase";

export const revalidate = 0;

export default async function ProjectsPage() {
  const { data: projects } = await supabaseAdmin
    .from("projects")
    .select("*")
    .is("deleted_at", null)
    .order("created_at", { ascending: false });

  return <Projects titlePrefix="My" initialProjects={projects || []} />;
}
