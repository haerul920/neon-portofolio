import React from "react";
import { X, Check, AlertCircle } from "lucide-react";

interface AIReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  originalText: string;
  suggestedText: string;
  type: "paraphrase" | "typo";
  loading?: boolean;
}

export default function AIReviewModal({
  isOpen,
  onClose,
  onConfirm,
  originalText,
  suggestedText,
  type,
  loading = false,
}: AIReviewModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#0f172a] border border-white/10 rounded-2xl w-full max-w-2xl shadow-2xl transform transition-all scale-100 opacity-100">
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  type === "paraphrase"
                    ? "bg-purple-500/20 text-purple-400"
                    : "bg-blue-500/20 text-blue-400"
                }`}
              >
                {type === "paraphrase" ? (
                  <AlertCircle size={20} />
                ) : (
                  <Check size={20} />
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  {type === "paraphrase"
                    ? "Paraphrase Suggestion"
                    : "Typo Check Result"}
                </h3>
                <p className="text-sm text-gray-400">
                  Review the AI suggestion below
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                Original Text
              </label>
              <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/10 text-gray-300 text-sm min-h-[120px] max-h-[300px] overflow-y-auto">
                {originalText}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                {type === "paraphrase" ? "Suggested Paraphrase" : "Correction"}
              </label>
              <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/10 text-white text-sm min-h-[120px] max-h-[300px] overflow-y-auto">
                {suggestedText}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/5">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white text-sm font-medium transition-colors"
            >
              No, keep original
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className={`px-6 py-2 rounded-lg text-white text-sm font-bold shadow-lg flex items-center gap-2 transition-all ${
                type === "paraphrase"
                  ? "bg-purple-600 hover:bg-purple-500 shadow-purple-500/20"
                  : "bg-blue-600 hover:bg-blue-500 shadow-blue-500/20"
              }`}
            >
              {loading ? "Applying..." : "Yes, use this"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
