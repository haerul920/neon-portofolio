"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type ToastType = "success" | "error" | "warning" | "info";

interface Toast {
  id: string;
  message: React.ReactNode;
  type: ToastType;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface ToastContextType {
  toast: {
    success: (message: string) => void;
    error: (message: string) => void;
    warning: (message: string) => void;
    info: (message: string) => void;
    custom: (
      message: React.ReactNode,
      options?: {
        action?: { label: string; onClick: () => void };
        duration?: number;
      }
    ) => void;
  };
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback(
    (message: React.ReactNode, type: ToastType, options?: any) => {
      const id = Math.random().toString(36).substring(7);
      setToasts((prev) => [
        ...prev,
        { id, message, type, action: options?.action },
      ]);

      if (!options?.action) {
        setTimeout(() => {
          removeToast(id);
        }, options?.duration || 5000);
      }
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = {
    success: (message: string) => addToast(message, "success"),
    error: (message: string) => addToast(message, "error"),
    warning: (message: string) => addToast(message, "warning"),
    info: (message: string) => addToast(message, "info"),
    custom: (message: React.ReactNode, options?: any) =>
      addToast(message, "info", options),
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9 }}
              className="pointer-events-auto min-w-[300px] max-w-md bg-gray-900/90 backdrop-blur-md border border-white/10 text-white p-4 rounded-lg shadow-xl flex items-start gap-3"
            >
              <div className="mt-1">
                {t.type === "success" && (
                  <CheckCircle className="text-green-400" size={20} />
                )}
                {t.type === "error" && (
                  <AlertCircle className="text-red-400" size={20} />
                )}
                {t.type === "warning" && (
                  <AlertTriangle className="text-yellow-400" size={20} />
                )}
                {t.type === "info" && (
                  <Info className="text-cyan-400" size={20} />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{t.message}</p>
                {t.action && (
                  <div className="mt-2 flex gap-2">
                    <button
                      onClick={() => {
                        t.action?.onClick();
                        removeToast(t.id);
                      }}
                      className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded transition-colors"
                    >
                      {t.action.label}
                    </button>
                    <button
                      onClick={() => removeToast(t.id)}
                      className="text-xs hover:bg-white/10 px-3 py-1.5 rounded transition-colors text-gray-400"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
              {!t.action && (
                <button
                  onClick={() => removeToast(t.id)}
                  className="text-gray-500 hover:text-white transition-colors"
                >
                  <X size={16} />
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
