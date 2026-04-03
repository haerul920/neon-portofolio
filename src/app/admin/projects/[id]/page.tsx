"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import ProjectForm from "../components/ProjectForm";

export default function EditProject({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProject() {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("id", params.id)
        .single();

      if (error) {
        console.error("Error fetching project:", error);
        router.push("/admin/projects");
      } else {
        setProject(data);
      }
      setLoading(false);
    }

    fetchProject();
  }, [params.id, router]);

  if (loading) return <div className="text-white p-8">Loading...</div>;
  if (!project) return null;

  return <ProjectForm initialData={project} isEditing={true} />;
}
