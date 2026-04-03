"use client";

import { useState, useEffect, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  X,
  Plus,
  Image as ImageIcon,
  Link as LinkIcon,
  Github,
  Search,
  ChevronDown,
  Sparkles,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MediaUploadModal from "../../blogs/components/MediaUploadModal";
import { useToast } from "@/src/components/ToastProvider";

const AVAILABLE_TAGS = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "MongoDB",
  "Express",
  "Python",
  "Django",
  "Flask",
  "Framer Motion",
  "Three.js",
  "Vue.js",
  "Angular",
  "Svelte",
  "Docker",
  "AWS",
  "Firebase",
  "Git",
  "GraphQL",
  "Redux",
  "Zustand",
  "Prisma",
  "Drizzle",
  "TRPC",
  "Stripe",
  "Clerk",
  "Vite",
  "Bun",
];

interface ProjectFormProps {
  initialData?: any;
  isEditing?: boolean;
}

export default function ProjectForm({
  initialData,
  isEditing = false,
}: ProjectFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [isThumbnailModalOpen, setIsThumbnailModalOpen] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [isTagDropdownOpen, setIsTagDropdownOpen] = useState(false);
  const [tagSearch, setTagSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsTagDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    description: initialData?.description || "",
    image: initialData?.image || "",
    tags: initialData?.tags || [],
    link: initialData?.link || "",
    source_code: initialData?.source_code || "",
    show_on_home: initialData?.show_on_home || false,
    ...initialData,
  });

  // Handle unsaved changes warning
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);

  const handleBack = () => {
    if (isDirty) {
      toast.custom(
        "You have unsaved changes. Are you sure you want to leave?",
        {
          action: {
            label: "Leave",
            onClick: () => router.push("/admin/projects"),
          },
        }
      );
    } else {
      router.push("/admin/projects");
    }
  };

  const updateFormData = (updates: Partial<typeof formData>) => {
    setFormData((prev: typeof formData) => ({ ...prev, ...updates }));
    setIsDirty(true);
  };

  const handleThumbnailInsert = (url: string) => {
    updateFormData({ image: url });
  };

  const addTag = (tag: string) => {
    if (tag && !formData.tags.includes(tag)) {
      updateFormData({ tags: [...formData.tags, tag] });
    }
  };

  const removeTag = (tagToRemove: string) => {
    updateFormData({
      tags: formData.tags.filter((tag: string) => tag !== tagToRemove),
    });
  };

  const generateDescription = async () => {
    if (!formData.title) {
      toast.error("Please enter a title first");
      return;
    }
    setGenerating(true);
    try {
      const res = await fetch("/api/ai/generate-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "description",
          context: `Project Title: ${
            formData.title
          }. Tags: ${formData.tags.join(", ")}`,
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setFormData({ ...formData, description: data.result });
      toast.success("Description generated!");
    } catch (error) {
      console.error("Error generating description:", error);
      toast.error("Failed to generate description");
    } finally {
      setGenerating(false);
    }
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const payload = {
      title: formData.title,
      description: formData.description,
      image: formData.image,
      tags: formData.tags,
      link: formData.link,
      source_code: formData.source_code,
      show_on_home: formData.show_on_home,
    };

    let error;
    if (isEditing) {
      const { error: updateError } = await supabase
        .from("projects")
        .update(payload)
        .eq("id", initialData.id);
      error = updateError;

      if (!updateError) {
        // Log to history
        await supabase.from("admin_history").insert([
          {
            action: "UPDATE",
            entity_type: "PROJECT",
            entity_id: initialData.id,
            details: { title: formData.title },
          },
        ]);

        // Notify subscribers on update
        fetch("/api/notify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: formData.title + " (Updated)",
            type: "Project",
            link: `${window.location.origin}/projects`,
            description: formData.description,
            image: formData.image,
          }),
        }).catch((err) => console.error("Failed to notify subscribers:", err));
      }
    } else {
      const { data: newProject, error: insertError } = await supabase
        .from("projects")
        .insert([payload])
        .select()
        .single();
      error = insertError;

      if (!insertError && newProject) {
        // Log to history
        await supabase.from("admin_history").insert([
          {
            action: "CREATE",
            entity_type: "PROJECT",
            entity_id: newProject.id,
            details: { title: formData.title },
          },
        ]);

        // Notify subscribers
        fetch("/api/notify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: formData.title,
            type: "Project",
            link: `${window.location.origin}/projects`,
            description: formData.description,
            image: formData.image,
          }),
        }).catch((err) => console.error("Failed to notify subscribers:", err));
      }
    }

    if (error) {
      toast.error("Error saving project: " + error.message);
    } else {
      toast.success(
        isEditing
          ? "Project updated successfully"
          : "Project created successfully"
      );
      setIsDirty(false);
      router.push("/admin/projects");
    }
    setLoading(false);
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={handleBack}
          className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
          {isEditing ? "Edit Project" : "New Project"}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="max-w-4xl space-y-6">
        <div className="space-y-2">
          <label className="text-sm text-gray-400">Title</label>
          <input
            type="text"
            required
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
            value={formData.title}
            onChange={(e) => updateFormData({ title: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm text-gray-400">Description</label>
            <button
              type="button"
              onClick={generateDescription}
              disabled={generating}
              className="text-xs flex items-center gap-1 text-purple-400 hover:text-purple-300 transition-colors disabled:opacity-50"
            >
              {generating ? (
                <Loader2 size={12} className="animate-spin" />
              ) : (
                <Sparkles size={12} />
              )}
              {generating ? "Generating..." : "AI Assist"}
            </button>
          </div>
          <textarea
            required
            rows={4}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
            value={formData.description}
            onChange={(e) => updateFormData({ description: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-gray-400">Thumbnail Image</label>
          <div className="space-y-4">
            {formData.image && (
              <div className="relative w-full h-64 rounded-lg overflow-hidden border border-white/10">
                <img
                  src={formData.image}
                  alt="Thumbnail preview"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => updateFormData({ image: "" })}
                  className="absolute top-2 right-2 p-1 bg-black/50 rounded-full text-white hover:bg-red-500/50 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            <div className="relative">
              <button
                type="button"
                onClick={() => setIsThumbnailModalOpen(true)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors flex items-center justify-center gap-2 hover:bg-white/10"
              >
                <ImageIcon size={20} />
                <span>Choose Thumbnail</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm text-gray-400 flex items-center gap-2">
              <LinkIcon size={14} /> Project Link (Live Demo)
            </label>
            <input
              type="url"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
              value={formData.link}
              onChange={(e) => updateFormData({ link: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-gray-400 flex items-center gap-2">
              <Github size={14} /> Source Code Link
            </label>
            <input
              type="url"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
              value={formData.source_code || ""}
              onChange={(e) => updateFormData({ source_code: e.target.value })}
            />
          </div>
        </div>

        {/* Show on Home Switch */}
        <div className="flex items-center gap-3 p-4 rounded-lg bg-white/5 border border-white/10">
          <div className="flex-1">
            <h3 className="text-white font-medium">Display on Home Page</h3>
            <p className="text-sm text-gray-400">
              Show this project in the featured section (Max 6)
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              updateFormData({ show_on_home: !formData.show_on_home })
            }
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              formData.show_on_home ? "bg-cyan-500" : "bg-gray-600"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                formData.show_on_home ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-gray-400">Tags</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {formData.tags.map((tag: string) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm flex items-center gap-2"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="hover:text-white transition-colors"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsTagDropdownOpen(!isTagDropdownOpen)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-left text-gray-400 focus:outline-none focus:border-cyan-400 transition-colors flex items-center justify-between group hover:bg-white/10"
            >
              <span>Add a tag...</span>
              <ChevronDown
                size={16}
                className={`group-hover:text-white transition-transform duration-200 ${
                  isTagDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {isTagDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute z-50 w-full mt-2 bg-[#0f172a] border border-white/10 rounded-xl shadow-2xl overflow-hidden ring-1 ring-white/10"
                >
                  <div className="p-2 border-b border-white/10">
                    <div className="flex items-center px-3 py-2 bg-white/5 rounded-lg border border-white/5 focus-within:border-cyan-500/50 transition-colors">
                      <Search size={14} className="text-gray-400 mr-2" />
                      <input
                        type="text"
                        placeholder="Search tags..."
                        className="bg-transparent border-none focus:outline-none text-sm text-white w-full placeholder-gray-500"
                        value={tagSearch}
                        onChange={(e) => setTagSearch(e.target.value)}
                        autoFocus
                      />
                    </div>
                  </div>
                  <div className="max-h-60 overflow-y-auto p-2 space-y-1 custom-scrollbar">
                    {AVAILABLE_TAGS.filter(
                      (tag) =>
                        !formData.tags.includes(tag) &&
                        tag.toLowerCase().includes(tagSearch.toLowerCase())
                    ).map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => {
                          addTag(tag);
                          setIsTagDropdownOpen(false);
                          setTagSearch("");
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-cyan-500/10 hover:text-cyan-400 text-gray-300 transition-all text-sm flex items-center justify-between group"
                      >
                        <span>{tag}</span>
                        <Plus
                          size={14}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      </button>
                    ))}
                    {AVAILABLE_TAGS.filter(
                      (tag) =>
                        !formData.tags.includes(tag) &&
                        tag.toLowerCase().includes(tagSearch.toLowerCase())
                    ).length === 0 && (
                      <div className="px-3 py-4 text-gray-500 text-sm text-center italic">
                        No matching tags found
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="pt-6">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-8 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white font-medium transition-all disabled:opacity-50"
          >
            <Save size={20} />
            {loading
              ? "Saving..."
              : isEditing
              ? "Update Project"
              : "Create Project"}
          </button>
        </div>
      </form>

      <MediaUploadModal
        isOpen={isThumbnailModalOpen}
        onClose={() => setIsThumbnailModalOpen(false)}
        onInsert={handleThumbnailInsert}
        type="image"
      />
    </div>
  );
}
