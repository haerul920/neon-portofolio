"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Upload,
  Link as LinkIcon,
  Image as ImageIcon,
  Video,
  Check,
  RotateCcw,
  RotateCw,
  Sparkles,
  Loader2,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import Cropper, { ReactCropperElement } from "react-cropper";
import "cropperjs/dist/cropper.css";
import { useToast } from "@/src/components/ToastProvider";

interface MediaUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInsert: (url: string) => void;
  type: "image" | "video";
}

export default function MediaUploadModal({
  isOpen,
  onClose,
  onInsert,
  type,
}: MediaUploadModalProps) {
  const [activeTab, setActiveTab] = useState<"upload" | "url" | "ai">("upload");
  const [url, setUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [prompt, setPrompt] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cropperRef = useRef<ReactCropperElement>(null);
  const { toast } = useToast();

  // Cropping state
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [aspect, setAspect] = useState<number | undefined>(4 / 3);

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url) {
      onInsert(url);
      onClose();
      setUrl("");
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (type === "video") {
        // Direct upload for video
        handleFileUpload(file);
      } else {
        // Read image for cropping
        const reader = new FileReader();
        reader.addEventListener("load", () =>
          setImageSrc(reader.result?.toString() || null)
        );
        reader.readAsDataURL(file);
      }
    }
  };

  const handleFileUpload = async (file: File | Blob) => {
    setUploading(true);
    try {
      const fileExt = type === "image" ? "jpg" : "mp4"; // Default extension
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `blog-content/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("uploads")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from("uploads").getPublicUrl(filePath);

      onInsert(data.publicUrl);
      onClose();
      setImageSrc(null); // Reset cropper
    } catch (error: any) {
      toast.error("Error uploading file: " + error.message);
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleCropAndUpload = async () => {
    const cropper = cropperRef.current?.cropper;
    if (!cropper) return;

    cropper.getCroppedCanvas().toBlob(async (blob) => {
      if (blob) {
        await handleFileUpload(blob);
      }
    }, "image/jpeg");
  };

  const handleGenerateImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt) return;

    setGenerating(true);
    try {
      // Note: Since we don't have direct access to Imagen, we'll simulate or use a placeholder
      // In a real scenario, this would call an API that uses Imagen or DALL-E
      // For now, we will use a placeholder service that generates images based on text
      // or simply notify the user that this feature requires a specific backend integration.

      const encodedPrompt = encodeURIComponent(prompt);
      const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}`;

      // We need to fetch this image and upload it to our storage to make it permanent
      const res = await fetch(imageUrl);
      const blob = await res.blob();

      await handleFileUpload(blob);

      toast.success("Image generated successfully!");
    } catch (error) {
      console.error("Error generating image:", error);
      toast.error("Failed to generate image");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-md bg-[#0f172a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10 shrink-0">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                {type === "image" ? (
                  <ImageIcon size={20} />
                ) : (
                  <Video size={20} />
                )}
                Insert {type === "image" ? "Image" : "Video"}
              </h3>
              <button
                onClick={() => {
                  onClose();
                  setImageSrc(null);
                }}
                className="p-1 text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-4 flex-1 overflow-y-auto">
              {!imageSrc ? (
                <>
                  <div className="flex gap-2 mb-6 bg-white/5 p-1 rounded-lg">
                    <button
                      onClick={() => setActiveTab("upload")}
                      className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                        activeTab === "upload"
                          ? "bg-cyan-500/20 text-cyan-400"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      Upload
                    </button>
                    <button
                      onClick={() => setActiveTab("url")}
                      className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                        activeTab === "url"
                          ? "bg-cyan-500/20 text-cyan-400"
                          : "text-gray-400 hover:text-white"
                      }`}
                    >
                      URL
                    </button>
                    {type === "image" && (
                      <button
                        onClick={() => setActiveTab("ai")}
                        className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                          activeTab === "ai"
                            ? "bg-purple-500/20 text-purple-400"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        <span className="flex items-center justify-center gap-2">
                          <Sparkles size={14} /> AI
                        </span>
                      </button>
                    )}
                  </div>

                  {activeTab === "ai" ? (
                    <form onSubmit={handleGenerateImage} className="space-y-4">
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">
                          Image Prompt
                        </label>
                        <textarea
                          value={prompt}
                          onChange={(e) => setPrompt(e.target.value)}
                          placeholder="Describe the image you want to generate..."
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-400 transition-colors h-32 resize-none"
                          autoFocus
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={!prompt || generating}
                        className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                      >
                        {generating ? (
                          <>
                            <Loader2 size={18} className="animate-spin" />{" "}
                            Generating...
                          </>
                        ) : (
                          <>
                            <Sparkles size={18} /> Generate Image
                          </>
                        )}
                      </button>
                      <p className="text-xs text-center text-gray-500">
                        Powered by AI. Images are generated based on your
                        description.
                      </p>
                    </form>
                  ) : activeTab === "upload" ? (
                    <div className="text-center py-8 border-2 border-dashed border-white/10 rounded-xl hover:border-cyan-500/50 transition-colors group">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept={type === "image" ? "image/*" : "video/*"}
                        onChange={handleFileSelect}
                        className="hidden"
                        id="file-upload"
                      />
                      <label
                        htmlFor="file-upload"
                        className="cursor-pointer flex flex-col items-center gap-4"
                      >
                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-cyan-500/20 group-hover:text-cyan-400 transition-colors">
                          <Upload size={24} />
                        </div>
                        <div>
                          <p className="text-white font-medium mb-1">
                            Click to upload {type}
                          </p>
                          <p className="text-sm text-gray-500">
                            {uploading
                              ? "Uploading..."
                              : `SVG, PNG, JPG or GIF (max. 800x400px)`}
                          </p>
                        </div>
                      </label>
                    </div>
                  ) : (
                    <form onSubmit={handleUrlSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm text-gray-400 mb-2">
                          {type === "image" ? "Image" : "Video"} URL
                        </label>
                        <div className="relative">
                          <LinkIcon
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                          />
                          <input
                            type="url"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder={`https://example.com/${type}.jpg`}
                            className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                            autoFocus
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        disabled={!url}
                        className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
                      >
                        Insert {type === "image" ? "Image" : "Video"}
                      </button>
                    </form>
                  )}
                </>
              ) : (
                <div className="flex flex-col h-full">
                  <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                    {[
                      { label: "16:9", value: 16 / 9 },
                      { label: "4:3", value: 4 / 3 },
                      { label: "1:1", value: 1 },
                      { label: "Free", value: NaN },
                    ].map((ratio) => (
                      <button
                        key={ratio.label}
                        onClick={() => {
                          setAspect(ratio.value);
                          if (cropperRef.current?.cropper) {
                            cropperRef.current.cropper.setAspectRatio(
                              ratio.value
                            );
                          }
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                          (isNaN(ratio.value) && isNaN(aspect || 0)) ||
                          aspect === ratio.value
                            ? "bg-cyan-500 text-white"
                            : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {ratio.label}
                      </button>
                    ))}
                  </div>
                  <div className="relative w-full h-64 bg-black rounded-lg overflow-hidden mb-4 shrink-0">
                    <Cropper
                      src={imageSrc}
                      style={{ height: "100%", width: "100%" }}
                      initialAspectRatio={4 / 3}
                      aspectRatio={aspect}
                      guides={true}
                      ref={cropperRef}
                      viewMode={1}
                      dragMode="move"
                      scalable={true}
                      cropBoxMovable={true}
                      cropBoxResizable={true}
                      background={false}
                      responsive={true}
                      autoCropArea={1}
                      checkOrientation={false}
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-4">
                      <button
                        onClick={() => cropperRef.current?.cropper.rotate(-90)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
                        title="Rotate Left"
                      >
                        <RotateCcw size={20} />
                      </button>
                      <button
                        onClick={() => cropperRef.current?.cropper.rotate(90)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors"
                        title="Rotate Right"
                      >
                        <RotateCw size={20} />
                      </button>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setImageSrc(null)}
                        className="flex-1 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-gray-300 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleCropAndUpload}
                        disabled={uploading}
                        className="flex-1 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {uploading ? (
                          "Uploading..."
                        ) : (
                          <>
                            <Check size={16} /> Crop & Insert
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
