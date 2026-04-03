"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Edit, Trash2, ExternalLink, Github, Star } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/src/components/ToastProvider";

export default function ProjectList() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .is("deleted_at", null)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching projects:", error);
      toast.error("Failed to fetch projects");
    } else {
      setProjects(data || []);
    }
    setLoading(false);
  }

  async function deleteProject(id: string) {
    toast.custom("Are you sure you want to move this project to trash?", {
      action: {
        label: "Delete",
        onClick: async () => {
          const project = projects.find((p) => p.id === id);

          const { error } = await supabase
            .from("projects")
            .update({ deleted_at: new Date().toISOString() })
            .eq("id", id);

          if (error) {
            console.error("Error deleting project:", error);
            toast.error("Failed to delete project");
          } else {
            // Log to history
            await supabase.from("admin_history").insert([
              {
                action: "DELETE",
                entity_type: "PROJECT",
                entity_id: id,
                details: { title: project?.title },
              },
            ]);
            toast.success("Project moved to trash");
            fetchProjects();
          }
        },
      },
    });
  }

  async function toggleShowOnHome(project: any) {
    const newValue = !project.show_on_home;

    if (newValue) {
      const currentCount = projects.filter((p) => p.show_on_home).length;
      if (currentCount >= 6) {
        toast.warning("Maximum 6 projects can be displayed on home page");
        return;
      }
    }

    // Optimistic update
    setProjects(
      projects.map((p) =>
        p.id === project.id ? { ...p, show_on_home: newValue } : p
      )
    );

    const { error } = await supabase
      .from("projects")
      .update({ show_on_home: newValue })
      .eq("id", project.id);

    if (error) {
      console.error("Error updating project:", error);
      toast.error("Failed to update project status");
      // Revert on error
      fetchProjects();
    } else {
      toast.success(
        newValue
          ? "Project added to home page"
          : "Project removed from home page"
      );
    }
  }

  if (loading) return <div className="text-white">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
          Manage Projects
        </h1>
        <Link
          href="/admin/projects/new"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-white transition-colors"
        >
          <Plus size={20} /> New Project
        </Link>
      </div>

      <div className="glass rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-gray-400">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Links</th>
              <th className="p-4 text-center">Home Page</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {projects.map((project) => (
              <tr
                key={project.id}
                className="hover:bg-white/5 transition-colors"
              >
                <td className="p-4 text-white font-medium">
                  <div className="flex items-center gap-3">{project.title}</div>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-white/5 hover:bg-cyan-500/20 text-gray-400 hover:text-cyan-400 transition-colors"
                        title="Live Demo"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                    {project.source_code && (
                      <a
                        href={project.source_code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-white/5 hover:bg-purple-500/20 text-gray-400 hover:text-purple-400 transition-colors"
                        title="Source Code"
                      >
                        <Github size={16} />
                      </a>
                    )}
                  </div>
                </td>
                <td className="p-4 text-center">
                  <button
                    onClick={() => toggleShowOnHome(project)}
                    className={`p-2 rounded-lg transition-colors ${
                      project.show_on_home
                        ? "text-yellow-400 bg-yellow-400/10 hover:bg-yellow-400/20"
                        : "text-gray-600 hover:text-gray-400"
                    }`}
                    title={
                      project.show_on_home
                        ? "Displayed on Home Page"
                        : "Click to display on Home Page"
                    }
                  >
                    <Star
                      size={20}
                      fill={project.show_on_home ? "currentColor" : "none"}
                    />
                  </button>
                </td>
                <td className="p-4 text-right space-x-2">
                  <Link
                    href={`/admin/projects/${project.id}`}
                    className="inline-block p-2 rounded-lg text-cyan-400 hover:bg-cyan-400/10 transition-colors"
                  >
                    <Edit size={18} />
                  </Link>
                  <button
                    onClick={() => deleteProject(project.id)}
                    className="inline-block p-2 rounded-lg text-red-400 hover:bg-red-400/10 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {projects.length === 0 && (
              <tr>
                <td colSpan={4} className="p-8 text-center text-gray-500">
                  No projects found. Create one to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
