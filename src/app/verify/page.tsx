"use client";

import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle, XCircle } from "lucide-react";
import { Suspense } from "react";

function VerifyContent() {
  const searchParams = useSearchParams();
  const status = searchParams.get("status");
  const message = searchParams.get("message");
  const token = searchParams.get("token");

  // Redirect legacy links (pointing to page) to API
  if (token && !status) {
    if (typeof window !== "undefined") {
      window.location.href = `/api/verify?token=${token}`;
    }
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Verifying...
      </div>
    );
  }

  const isSuccess = status === "success";

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-strong p-8 rounded-2xl max-w-md w-full text-center border border-white/10"
      >
        <div className="flex justify-center mb-6">
          {isSuccess ? (
            <CheckCircle className="text-green-400 w-16 h-16" />
          ) : (
            <XCircle className="text-red-400 w-16 h-16" />
          )}
        </div>

        <h1 className="text-2xl font-bold text-white mb-4">
          {isSuccess ? "Email Verified!" : "Verification Failed"}
        </h1>

        <p className="text-gray-400 mb-8">
          {isSuccess
            ? "Thank you for verifying your email. You are now subscribed to updates."
            : message || "Something went wrong. Please try again."}
        </p>

        <Link href="/">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium w-full"
          >
            Back to Home
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-white">
          Loading...
        </div>
      }
    >
      <VerifyContent />
    </Suspense>
  );
}
