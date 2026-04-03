"use client";

import React, {
  useState,
  useMemo,
  useRef,
  useEffect,
  useCallback,
} from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Image as ImageIcon,
  Video,
  FileText,
  Code,
  Sparkles,
  Wand2,
  CheckCircle2,
  Loader2,
  X,
} from "lucide-react";
import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css";
import { CATEGORY_COLORS } from "@/lib/utils";
import { useToast } from "@/src/components/ToastProvider";
import MediaUploadModal from "./MediaUploadModal";
import AIReviewModal from "./AIReviewModal";

const ReactQuill = dynamic(
  async () => {
    const mod = await import("react-quill");
    const RQ = mod.default;
    const Quill = mod.Quill || RQ.Quill;

    if (Quill) {
      try {
        // Register Custom Fonts
        const Font = Quill.import("formats/font");
        Font.whitelist = [
          "roboto",
          "open-sans",
          "lato",
          "montserrat",
          "oswald",
          "raleway",
        ];
        Quill.register(Font, true);

        // Register Custom Blots
        const BlockEmbed = Quill.import("blots/block/embed");

        // --- Video Blot ---
        class VideoBlot extends BlockEmbed {
          static create(value: string) {
            const node = super.create();
            node.setAttribute(
              "style",
              "width: 100%; margin: 1rem 0; display: flex; justify-content: center;"
            );

            const isYouTube =
              value.includes("youtube.com") || value.includes("youtu.be");
            const isVimeo = value.includes("vimeo.com");

            if (isYouTube || isVimeo) {
              const iframe = document.createElement("iframe");
              iframe.setAttribute("frameborder", "0");
              iframe.setAttribute("allowfullscreen", "true");
              iframe.setAttribute(
                "style",
                "width: 100%; aspect-ratio: 16/9; border-radius: 0.75rem;"
              );

              let src = value;
              if (isYouTube) {
                if (src.includes("watch?v="))
                  src = src.replace("watch?v=", "embed/");
                else if (src.includes("youtu.be/"))
                  src = src.replace("youtu.be/", "youtube.com/embed/");
              }
              if (isVimeo && !src.includes("player.vimeo.com")) {
                const videoId = src.split("/").pop();
                src = `https://player.vimeo.com/video/${videoId}`;
              }

              iframe.setAttribute("src", src);
              node.appendChild(iframe);
            } else {
              const video = document.createElement("video");
              video.setAttribute("controls", "");
              video.setAttribute(
                "style",
                "max-width: 100%; border-radius: 0.75rem;"
              );
              video.setAttribute("src", value);
              node.appendChild(video);
            }
            return node;
          }

          static value(node: any) {
            const iframe = node.querySelector("iframe");
            const video = node.querySelector("video");
            return iframe
              ? iframe.getAttribute("src")
              : video
              ? video.getAttribute("src")
              : "";
          }
        }
        VideoBlot.blotName = "video";
        VideoBlot.tagName = "div";
        VideoBlot.className = "ql-video-container";
        Quill.register(VideoBlot);

        // --- File Blot ---
        class FileBlot extends BlockEmbed {
          static create(value: any) {
            const node = super.create();
            node.setAttribute("contenteditable", "false");
            node.setAttribute("style", "margin: 1rem 0;");

            const { url, name } = value;

            const container = document.createElement("div");
            container.className =
              "file-attachment not-prose p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-4 hover:bg-white/10 transition-colors group cursor-default";

            const leftDiv = document.createElement("div");
            leftDiv.className = "flex items-center gap-3 overflow-hidden";

            const iconDiv = document.createElement("div");
            iconDiv.className =
              "w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 text-emerald-400 shrink-0";
            iconDiv.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>`;

            const textDiv = document.createElement("div");
            textDiv.className = "flex flex-col overflow-hidden";

            const nameSpan = document.createElement("span");
            nameSpan.className = "font-medium text-white text-sm truncate";
            nameSpan.innerText = name;

            const typeSpan = document.createElement("span");
            typeSpan.className = "text-xs text-gray-400";
            typeSpan.innerText = "Document";

            textDiv.appendChild(nameSpan);
            textDiv.appendChild(typeSpan);

            leftDiv.appendChild(iconDiv);
            leftDiv.appendChild(textDiv);

            const actionsDiv = document.createElement("div");
            actionsDiv.className = "flex items-center gap-2 shrink-0";

            const previewBtn = document.createElement("a");
            previewBtn.href = url;
            previewBtn.target = "_blank";
            previewBtn.rel = "noopener noreferrer";
            previewBtn.className =
              "px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 !text-white text-xs font-medium transition-all flex items-center gap-2 group-hover:border-white/20 !no-underline";
            previewBtn.style.cssText =
              "color: white !important; text-decoration: none !important;";
            previewBtn.innerHTML = `
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
              <span>Preview</span>
            `;

            const downloadBtn = document.createElement("a");
            downloadBtn.href = `${url}?download=`;
            downloadBtn.setAttribute("download", name);
            downloadBtn.target = "_blank";
            downloadBtn.rel = "noopener noreferrer";
            downloadBtn.className =
              "px-4 py-2 rounded-lg bg-[#34D399] !text-white text-xs font-bold shadow-lg shadow-emerald-500/20 flex items-center gap-2 hover:bg-[#10B981] transition-colors !no-underline";
            downloadBtn.style.cssText =
              "color: white !important; text-decoration: none !important;";
            downloadBtn.innerHTML = `
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              <span>Download</span>
            `;

            actionsDiv.appendChild(previewBtn);
            actionsDiv.appendChild(downloadBtn);

            container.appendChild(leftDiv);
            container.appendChild(actionsDiv);

            node.appendChild(container);
            node.dataset.url = url;
            node.dataset.name = name;

            return node;
          }

          static value(node: any) {
            return {
              url: node.dataset.url,
              name: node.dataset.name,
            };
          }
        }
        FileBlot.blotName = "file-attachment";
        FileBlot.tagName = "div";
        FileBlot.className = "ql-file-attachment";
        Quill.register(FileBlot);

        const ImageResize = (await import("quill-image-resize-module-react"))
          .default;
        Quill.register("modules/imageResize", ImageResize);
      } catch (error) {
        console.error("Error registering modules:", error);
      }
    }

    return ({ forwardedRef, ...props }: any) => (
      <RQ ref={forwardedRef} {...props} />
    );
  },
  { ssr: false }
);

const categories = Object.keys(CATEGORY_COLORS);

interface BlogPostFormProps {
  initialData?: any;
  isEditing?: boolean;
}

const CustomToolbar = React.memo(
  ({ toggleCodeView }: { toggleCodeView: () => void }) => (
    <div
      id="toolbar"
      className="sticky top-0 z-50 flex flex-wrap items-center gap-1 bg-[#020817]/95 backdrop-blur-sm border-b border-white/10 p-2 rounded-t-lg"
    >
      <span className="ql-formats">
        <select className="ql-font" defaultValue="">
          <option value="">Sans Serif</option>
          <option value="roboto">Roboto</option>
          <option value="open-sans">Open Sans</option>
          <option value="lato">Lato</option>
          <option value="montserrat">Montserrat</option>
          <option value="oswald">Oswald</option>
          <option value="raleway">Raleway</option>
        </select>
        <select className="ql-header" defaultValue="">
          <option value="1">Heading 1</option>
          <option value="2">Heading 2</option>
          <option value="3">Heading 3</option>
          <option value="">Normal</option>
        </select>
      </span>
      <span className="ql-formats">
        <button className="ql-bold" />
        <button className="ql-italic" />
        <button className="ql-underline" />
        <button className="ql-strike" />
        <button className="ql-blockquote" />
      </span>
      <span className="ql-formats">
        <button className="ql-list" value="ordered" />
        <button className="ql-list" value="bullet" />
        <button className="ql-indent" value="-1" />
        <button className="ql-indent" value="+1" />
      </span>
      <span className="ql-formats">
        <button className="ql-script" value="sub" />
        <button className="ql-script" value="super" />
      </span>
      <span className="ql-formats">
        <select className="ql-align" defaultValue="">
          <option value=""></option>
          <option value="center"></option>
          <option value="right"></option>
          <option value="justify"></option>
        </select>
      </span>
      <span className="ql-formats">
        <button className="ql-link" />
        <button className="ql-image" />
        <button className="ql-video" />
        <button className="ql-insertFile" style={{ width: "auto" }}>
          <FileText size={16} />
        </button>
        <button
          type="button"
          onClick={toggleCodeView}
          className="ql-codeView text-gray-400"
          id="code-view-btn"
          style={{ width: "auto" }}
          title="Toggle HTML Source"
        >
          <Code size={16} />
        </button>
      </span>
      <span className="ql-formats">
        <button className="ql-clean" />
      </span>
    </div>
  )
);
CustomToolbar.displayName = "CustomToolbar";

export default function BlogPostForm({
  initialData,
  isEditing = false,
}: BlogPostFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const quillRef = useRef<any>(null);

  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isThumbnailModalOpen, setIsThumbnailModalOpen] = useState(false);
  const [isCodeView, setIsCodeView] = useState(false);
  const [lastSelection, setLastSelection] = useState<any>(null);
  const [isDirty, setIsDirty] = useState(false);

  // AI Review State
  const [aiReviewOpen, setAiReviewOpen] = useState(false);
  const [aiReviewData, setAiReviewData] = useState({
    original: "",
    suggested: "",
    type: "paraphrase" as "paraphrase" | "typo",
  });
  const [aiSelectionRange, setAiSelectionRange] = useState<{
    index: number;
    length: number;
  } | null>(null);

  const [formData, setFormData] = useState(
    initialData || {
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      image: "",
      category: "Tech",
      color: "cyan",
      author: "Haerul",
      date: new Date().toISOString().split("T")[0],
    }
  );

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
            onClick: () => router.push("/admin/blogs"),
          },
        }
      );
    } else {
      router.push("/admin/blogs");
    }
  };

  const updateFormData = (updates: Partial<typeof formData>) => {
    setFormData((prev: typeof formData) => ({ ...prev, ...updates }));
    setIsDirty(true);
  };

  if (isEditing && initialData && !formData.date.includes("-")) {
    const parsedDate = new Date(initialData.date);
    if (!isNaN(parsedDate.getTime())) {
      formData.date = parsedDate.toISOString().split("T")[0];
    }
  }

  const imageHandler = () => {
    const quill = quillRef.current.getEditor();
    const range = quill.getSelection();
    setLastSelection(range);
    setIsImageModalOpen(true);
  };

  const videoHandler = () => {
    const quill = quillRef.current.getEditor();
    const range = quill.getSelection();
    setLastSelection(range);
    setIsVideoModalOpen(true);
  };

  const handleMediaInsert = (url: string, type: "image" | "video") => {
    const quill = quillRef.current.getEditor();
    const index = lastSelection?.index ?? quill.getLength() - 1;
    if (type === "image") {
      quill.insertEmbed(index, "image", url);
    } else {
      quill.insertEmbed(index, "video", url);
    }
    quill.setSelection(index + 1);
    setIsDirty(true);
  };

  const handleThumbnailInsert = (url: string) => {
    updateFormData({ image: url });
  };

  const fileHandler = () => {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", ".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt");
    input.click();

    input.onchange = async () => {
      if (input.files && input.files[0]) {
        const file = input.files[0];
        const fileName = file.name;
        const fileExt = fileName.split(".").pop()?.toLowerCase() || "";
        const storageFileName = `${Math.random()
          .toString(36)
          .substring(2)}.${fileExt}`;
        const filePath = `blog-files/${storageFileName}`;

        const { error: uploadError } = await supabase.storage
          .from("uploads")
          .upload(filePath, file);

        if (uploadError) {
          toast.error("Error uploading file: " + uploadError.message);
          return;
        }

        const { data } = supabase.storage
          .from("uploads")
          .getPublicUrl(filePath);
        const publicUrl = data.publicUrl;

        const quill = quillRef.current.getEditor();
        const range = quill.getSelection();
        const index = range ? range.index : quill.getLength();

        quill.insertEmbed(index, "file-attachment", {
          url: publicUrl,
          name: fileName,
        } as any);
        quill.insertText(index + 1, "\n");
        quill.setSelection(index + 2);
      }
    };
  };

  const toggleCodeView = useCallback(() => {
    setIsCodeView((prev) => !prev);
  }, []);

  // Manually update Code View button style to avoid re-rendering the toolbar
  useEffect(() => {
    const btn = document.getElementById("code-view-btn");
    if (btn) {
      if (isCodeView) {
        btn.classList.add("text-cyan-400");
        btn.classList.remove("text-gray-400");
      } else {
        btn.classList.add("text-gray-400");
        btn.classList.remove("text-cyan-400");
      }
    }
  }, [isCodeView]);

  const modules = useMemo(
    () => ({
      toolbar: {
        container: "#toolbar",
        handlers: {
          image: imageHandler,
          video: videoHandler,
          insertFile: fileHandler,
        },
      },
      imageResize: {
        modules: ["Resize", "DisplaySize", "Toolbar"],
      },
    }),
    []
  );

  const generateAIContent = async (type: "paraphrase" | "typo") => {
    const quill = quillRef.current?.getEditor();
    if (!quill) return;

    let textToProcess = "";
    let range = quill.getSelection();

    if (type === "paraphrase") {
      if (!range || range.length === 0) {
        toast.error("Please select text to paraphrase");
        return;
      }
      textToProcess = quill.getText(range.index, range.length);
    } else {
      // For typo, use selection if exists, otherwise whole text
      if (range && range.length > 0) {
        textToProcess = quill.getText(range.index, range.length);
      } else {
        textToProcess = quill.getText();
        // If whole text, we might want to select it all to replace it later?
        // Or just replace content?
        // Let's assume we replace content if no selection.
      }
    }

    if (!textToProcess.trim()) {
      toast.error("No content to process");
      return;
    }

    setGenerating(true);
    try {
      const res = await fetch("/api/ai/generate-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          prompt: textToProcess,
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      if (type === "typo" && data.result.includes("No errors found")) {
        toast.success("No typos found!");
        return;
      }

      setAiReviewData({
        original: textToProcess,
        suggested: data.result,
        type,
      });

      if (range) {
        setAiSelectionRange({ index: range.index, length: range.length });
      } else {
      }

      setAiReviewOpen(true);
    } catch (error) {
      console.error("Error generating content:", error);
      toast.error(
        "Failed to process content: " +
          ((error as any).message || "Unknown error")
      );
    } finally {
      setGenerating(false);
    }
  };

  const handleAIConfirm = () => {
    const quill = quillRef.current?.getEditor();
    if (!quill) return;

    if (aiReviewData.type === "paraphrase") {
      if (aiSelectionRange) {
        quill.deleteText(aiSelectionRange.index, aiSelectionRange.length);
        quill.insertText(aiSelectionRange.index, aiReviewData.suggested);
        // Restore selection at the end of inserted text
        quill.setSelection(
          aiSelectionRange.index + aiReviewData.suggested.length
        );
      }
    } else {
      // Typo check
      if (aiSelectionRange) {
        // Replace selection
        quill.deleteText(aiSelectionRange.index, aiSelectionRange.length);
        quill.insertText(aiSelectionRange.index, aiReviewData.suggested);
        quill.setSelection(
          aiSelectionRange.index + aiReviewData.suggested.length
        );
      } else {
        // Replace whole content
        quill.setText(aiReviewData.suggested);
      }
    }

    setAiReviewOpen(false);
    setIsDirty(true);
    toast.success("Changes applied!");
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const formattedDate = new Date(formData.date).toLocaleDateString(
        "en-US",
        {
          month: "short",
          day: "numeric",
          year: "numeric",
        }
      );

      const payload = { ...formData, date: formattedDate };

      let error;
      if (isEditing) {
        const { error: updateError } = await supabase
          .from("posts")
          .update(payload)
          .eq("id", initialData.id);
        error = updateError;

        if (!updateError) {
          await supabase.from("admin_history").insert([
            {
              action: "UPDATE",
              entity_type: "BLOG",
              entity_id: initialData.id,
              details: { title: formData.title },
            },
          ]);
        }
      } else {
        const { data: newPost, error: insertError } = await supabase
          .from("posts")
          .insert([payload])
          .select()
          .single();
        error = insertError;

        if (!insertError && newPost) {
          await supabase.from("admin_history").insert([
            {
              action: "CREATE",
              entity_type: "BLOG",
              entity_id: newPost.id,
              details: { title: formData.title },
            },
          ]);

          // Notify subscribers safely
          try {
            const description =
              formData.excerpt ||
              (formData.content
                ? formData.content.replace(/<[^>]*>?/gm, "")
                : "");

            fetch("/api/notify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                title: formData.title,
                type: "Blog Post",
                link: `${window.location.origin}/blog/${formData.slug}`,
                description: description,
                image: formData.image,
              }),
            }).catch((err) => console.error("Notify failed:", err));
          } catch (notifyError) {
            console.error("Error sending notification:", notifyError);
          }
        }
      }

      if (error) {
        throw error;
      }

      toast.success(
        isEditing ? "Post updated successfully" : "Post created successfully"
      );
      setIsDirty(false);
      router.push("/admin/blogs");
    } catch (error: any) {
      console.error("Error saving post:", error);
      toast.error("Error saving post: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <style jsx global>{`
        .quill-wrapper {
          position: relative;
        }
        .quill-wrapper .ql-container {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.1);
          border-bottom-left-radius: 0.5rem;
          border-bottom-right-radius: 0.5rem;
          color: white;
          font-size: 1rem;
          border-top: none;
        }
        .quill-wrapper .ql-stroke {
          stroke: #9ca3af !important;
        }
        .quill-wrapper .ql-fill {
          fill: #9ca3af !important;
        }
        .quill-wrapper .ql-picker {
          color: #9ca3af !important;
        }
        .quill-wrapper .ql-editor {
          min-height: 300px;
        }
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(1);
          opacity: 0.6;
          cursor: pointer;
        }
        input[type="date"]::-webkit-calendar-picker-indicator:hover {
          opacity: 1;
        }
        .ql-editor .ql-align-center {
          text-align: center;
        }
        .ql-editor .ql-align-right {
          text-align: right;
        }
        .ql-editor .ql-align-justify {
          text-align: justify;
        }
        .ql-editor img {
          display: inline-block;
          vertical-align: middle;
          border-radius: 0.75rem;
        }
        .ql-editor .image-resizer-handle {
          background-color: #06b6d4 !important;
          border-color: white !important;
        }
        .ql-editor .image-resizer-toolbar {
          filter: invert(1);
        }
      `}</style>
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={handleBack}
          className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
          {isEditing ? "Edit Blog Post" : "New Blog Post"}
        </h1>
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
            <label className="text-sm text-gray-400">Slug</label>
            <input
              type="text"
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
              value={formData.slug}
              onChange={(e) => updateFormData({ slug: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-gray-400">Excerpt</label>
          <textarea
            required
            rows={3}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
            value={formData.excerpt}
            onChange={(e) => updateFormData({ excerpt: e.target.value })}
          />
        </div>

        <div className="space-y-2 quill-wrapper">
          <div className="flex justify-between items-center">
            <label className="text-sm text-gray-400">Content</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => generateAIContent("paraphrase")}
                disabled={generating}
                className="text-xs flex items-center gap-1 px-2 py-1 rounded bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 transition-colors disabled:opacity-50"
                title="Paraphrase content"
              >
                {generating ? (
                  <Loader2 size={12} className="animate-spin" />
                ) : (
                  <Wand2 size={12} />
                )}
                Paraphrase
              </button>
              <button
                type="button"
                onClick={() => generateAIContent("typo")}
                disabled={generating}
                className="text-xs flex items-center gap-1 px-2 py-1 rounded bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-colors disabled:opacity-50"
                title="Check for typos"
              >
                {generating ? (
                  <Loader2 size={12} className="animate-spin" />
                ) : (
                  <CheckCircle2 size={12} />
                )}
                Check Typos
              </button>
            </div>
          </div>

          <CustomToolbar
            key={isCodeView ? "code" : "rich"}
            toggleCodeView={toggleCodeView}
          />
          {isCodeView ? (
            <textarea
              className="w-full h-[300px] bg-black/50 border border-white/10 rounded-b-lg p-4 text-white font-mono text-sm focus:outline-none focus:border-cyan-400 transition-colors"
              value={formData.content}
              onChange={(e) => updateFormData({ content: e.target.value })}
            />
          ) : (
            <ReactQuill
              forwardedRef={quillRef}
              theme="snow"
              value={formData.content}
              onChange={(value: string) => updateFormData({ content: value })}
              modules={modules}
            />
          )}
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
            <label className="text-sm text-gray-400">Category</label>
            <select
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors [&>option]:bg-gray-900"
              value={formData.category}
              onChange={(e) => {
                const newCategory = e.target.value;
                updateFormData({
                  category: newCategory,
                  color: CATEGORY_COLORS[newCategory] || "cyan",
                });
              }}
            >
              <option value="" disabled>
                Select a category
              </option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat} ({CATEGORY_COLORS[cat] || "default"})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm text-gray-400">Author</label>
            <input
              type="text"
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
              value={formData.author}
              onChange={(e) => updateFormData({ author: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-gray-400">Date</label>
            <input
              type="date"
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
              value={formData.date}
              onChange={(e) => updateFormData({ date: e.target.value })}
            />
          </div>
        </div>

        <div className="pt-6">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-8 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white font-medium transition-all disabled:opacity-50"
          >
            <Save size={20} />
            {loading ? "Saving..." : isEditing ? "Update Post" : "Create Post"}
          </button>
        </div>
      </form>

      <MediaUploadModal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        onInsert={(url) => handleMediaInsert(url, "image")}
        type="image"
      />

      <MediaUploadModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        onInsert={(url) => handleMediaInsert(url, "video")}
        type="video"
      />

      <MediaUploadModal
        isOpen={isThumbnailModalOpen}
        onClose={() => setIsThumbnailModalOpen(false)}
        onInsert={handleThumbnailInsert}
        type="image"
      />
      <AIReviewModal
        isOpen={aiReviewOpen}
        onClose={() => setAiReviewOpen(false)}
        onConfirm={handleAIConfirm}
        originalText={aiReviewData.original}
        suggestedText={aiReviewData.suggested}
        type={aiReviewData.type}
      />
    </div>
  );
}
