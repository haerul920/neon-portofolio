"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  X,
  Upload,
  Trophy,
  Medal,
  Star,
  Award,
  Crown,
  GraduationCap,
  BadgeCheck,
  Shield,
  Zap,
  Target,
  Flag,
  Bookmark,
  Image as ImageIcon,
  Sparkles,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import * as LucideIcons from "lucide-react";
import MediaUploadModal from "../../blogs/components/MediaUploadModal";
import { useToast } from "@/src/components/ToastProvider";

const ICON_OPTIONS = [
  "Trophy",
  "Medal",
  "Star",
  "Award",
  "Crown",
  "GraduationCap",
  "BadgeCheck",
  "Shield",
  "Zap",
  "Target",
  "Flag",
  "Bookmark",
];

interface AchievementFormProps {
  initialData?: any;
  isEditing?: boolean;
}

export default function AchievementForm({
  initialData,
  isEditing = false,
}: AchievementFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [isThumbnailModalOpen, setIsThumbnailModalOpen] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const [extracting, setExtracting] = useState(false);

  const [formData, setFormData] = useState(
    initialData || {
      title: "",
      organization: "",
      description: "",
      date: new Date().toISOString().split("T")[0],
      icon: "Trophy",
      image: "",
      file: "",
    }
  );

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
            onClick: () => router.push("/admin/achievements"),
          },
        }
      );
    } else {
      router.push("/admin/achievements");
    }
  };

  const updateFormData = (updates: Partial<typeof formData>) => {
    setFormData((prev: typeof formData) => ({ ...prev, ...updates }));
    setIsDirty(true);
  };

  // Ensure date is in YYYY-MM-DD format for the input
  if (isEditing && initialData && !formData.date.includes("-")) {
    // Try to parse if it's not already in YYYY-MM-DD (though we save it as such now)
    const parsedDate = new Date(initialData.date);
    if (!isNaN(parsedDate.getTime())) {
      formData.date = parsedDate.toISOString().split("T")[0];
    }
  }

  const handleThumbnailInsert = (url: string) => {
    updateFormData({ image: url });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    const fileExt = file.name.split(".").pop();
    const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = `achievement-files/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("uploads")
      .upload(filePath, file);

    if (uploadError) {
      toast.error("Error uploading file: " + uploadError.message);
      return;
    }

    const { data } = supabase.storage.from("uploads").getPublicUrl(filePath);

    updateFormData({ file: data.publicUrl });
    updateFormData({ file: data.publicUrl });
  };

  const handleAutoFill = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    if (!file.type.startsWith("image/") && file.type !== "application/pdf") {
      toast.error("Please select an image or PDF file for auto-fill");
      return;
    }

    setExtracting(true);
    try {
      // 1. Convert to base64
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const base64Data = (reader.result as string).split(",")[1];

        // 2. Send to AI
        const res = await fetch("/api/ai/extract-achievement", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            image: base64Data,
            mimeType: file.type,
          }),
        });

        const data = await res.json();
        if (data.error) throw new Error(data.error);

        // 3. Fill form
        updateFormData({
          title: data.title || formData.title,
          organization: data.organizer || formData.organization,
          description: data.description || formData.description,
          date: data.date || formData.date,
        });

        toast.success("Form auto-filled from image!");

        // 4. Upload file as document automatically
        const fileExt = file.name.split(".").pop();
        const fileName = `${Math.random()
          .toString(36)
          .substring(2)}.${fileExt}`;
        const filePath = `achievement-files/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("uploads")
          .upload(filePath, file);

        if (!uploadError) {
          const { data: urlData } = supabase.storage
            .from("uploads")
            .getPublicUrl(filePath);
          updateFormData({ file: urlData.publicUrl });
        }
      };
    } catch (error) {
      console.error("Error extracting achievement:", error);
      toast.error("Failed to extract details");
    } finally {
      setExtracting(false);
    }
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    // Format date for display if needed, but keeping YYYY-MM-DD is often better for sorting
    // The user requested a "UI to select the date", input type="date" gives YYYY-MM-DD
    // We can store it as is or format it. Let's store as YYYY-MM-DD for consistency with input
    // or format it to "Month YYYY" if that's preferred for display.
    // Given the reference image shows "14 September 2023", let's format it before saving.

    const dateObj = new Date(formData.date);
    const formattedDate = dateObj.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const payload = { ...formData, date: formattedDate };

    let error;
    if (isEditing) {
      const { error: updateError } = await supabase
        .from("achievements")
        .update(payload)
        .eq("id", initialData.id);
      error = updateError;

      if (!updateError) {
        // Log to history
        await supabase.from("admin_history").insert([
          {
            action: "UPDATE",
            entity_type: "ACHIEVEMENT",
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
            type: "Achievement",
            link: `${window.location.origin}/achievements`,
            description: formData.description,
            image: formData.image,
          }),
        }).catch((err) => console.error("Failed to notify subscribers:", err));
      }
    } else {
      const { data: newAchievement, error: insertError } = await supabase
        .from("achievements")
        .insert([payload])
        .select()
        .single();
      error = insertError;

      if (!insertError && newAchievement) {
        // Log to history
        await supabase.from("admin_history").insert([
          {
            action: "CREATE",
            entity_type: "ACHIEVEMENT",
            entity_id: newAchievement.id,
            details: { title: formData.title },
          },
        ]);

        // Notify subscribers
        fetch("/api/notify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: formData.title,
            type: "Achievement",
            link: `${window.location.origin}/achievements`,
            description: formData.description,
            image: formData.image,
          }),
        }).catch((err) => console.error("Failed to notify subscribers:", err));
      }
    }

    if (error) {
      toast.error("Error saving achievement: " + error.message);
    } else {
      toast.success(
        isEditing
          ? "Achievement updated successfully"
          : "Achievement created successfully"
      );
      setIsDirty(false);
      router.push("/admin/achievements");
    }
    setLoading(false);
  }

  // Dynamic icon component
  const SelectedIcon = (LucideIcons as any)[formData.icon] || Trophy;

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
          {isEditing ? "Edit Achievement" : "New Achievement"}
        </h1>
      </div>

      {/* AI Auto-fill Section */}
      <div className="mb-8 p-6 rounded-xl bg-gradient-to-r from-purple-900/20 to-cyan-900/20 border border-purple-500/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400">
              <Sparkles size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">AI Auto-fill</h3>
              <p className="text-sm text-gray-400">
                Upload a certificate to automatically fill details
              </p>
            </div>
          </div>
          <div className="relative">
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={handleAutoFill}
              disabled={extracting}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
            />
            <button
              type="button"
              disabled={extracting}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-500 text-white font-medium hover:bg-purple-600 transition-colors disabled:opacity-50"
            >
              {extracting ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Upload size={18} />
              )}
              {extracting ? "Extracting..." : "Upload & Auto-fill"}
            </button>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="max-w-4xl space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            <label className="text-sm text-gray-400">Organization</label>
            <input
              type="text"
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
              value={formData.organization}
              onChange={(e) => updateFormData({ organization: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-gray-400">
            Description (Optional)
          </label>
          <textarea
            rows={3}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
            value={formData.description}
            onChange={(e) => updateFormData({ description: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm text-gray-400">Date</label>
            <input
              type="date"
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors [color-scheme:dark]"
              value={formData.date}
              onChange={(e) => updateFormData({ date: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-gray-400">Icon</label>
            <div className="relative">
              <select
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors appearance-none [&>option]:bg-gray-900"
                value={formData.icon}
                onChange={(e) => updateFormData({ icon: e.target.value })}
              >
                {ICON_OPTIONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-cyan-400">
                <SelectedIcon size={20} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm text-gray-400">Thumbnail Image</label>
            <div className="space-y-4">
              {formData.image && (
                <div className="relative w-full h-48 rounded-lg overflow-hidden border border-white/10">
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

          <div className="space-y-2">
            <label className="text-sm text-gray-400">
              Document (Certificate/Proof)
            </label>
            <div className="space-y-4">
              {formData.file && (
                <div className="p-4 rounded-lg bg-white/5 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📄</span>
                    <span className="text-sm text-gray-300 truncate max-w-[150px]">
                      Document Uploaded
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => updateFormData({ file: "" })}
                    className="text-red-400 hover:text-red-300 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              )}
              <div className="relative">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.jpg,.png"
                  onChange={handleFileUpload}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-500/10 file:text-purple-400 hover:file:bg-purple-500/20 cursor-pointer"
                />
              </div>
            </div>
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
              ? "Update Achievement"
              : "Create Achievement"}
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
