"use client";

import { useState } from "react";
import { ShieldCheck, Send, Loader2, Lock } from "lucide-react";
import { motion } from "framer-motion";
import { sendAdminOTP, verifyAdminOTP } from "../actions/otp";
import { useRouter } from "next/navigation";

export default function OtpVerification() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSend = async () => {
    setLoading(true);
    setError("");
    const result = await sendAdminOTP();
    setLoading(false);

    if (result.success) {
      setSent(true);
    } else {
      setError(result.error || "Failed to send code");
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await verifyAdminOTP(code);

    if (result.success) {
      router.refresh(); // Refresh to clear the lock screen
    } else {
      setError(result.error || "Invalid code");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[600px] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md z-40 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-[#1a1f2e] border border-white/10 rounded-2xl p-8 shadow-2xl relative z-50"
        >
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-16 h-16 bg-cyan-500/10 rounded-full flex items-center justify-center mb-4 text-cyan-400">
              <Lock size={32} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Security Verification
            </h2>
            <p className="text-gray-400">
              Top-secret area. Please verify your identity to proceed.
            </p>
          </div>

          {!sent ? (
            <div className="space-y-6">
              <p className="text-sm text-gray-300 text-center">
                We need to send a verification code to your registered email
                (haerulalgifar920@gmail.com).
              </p>
              {error && (
                <p className="text-red-400 text-sm text-center">{error}</p>
              )}
              <button
                onClick={handleSend}
                disabled={loading}
                className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <Send size={20} />
                )}
                Send Verification Code
              </button>
            </div>
          ) : (
            <form onSubmit={handleVerify} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm text-gray-400 ml-1">
                  Enter 6-digit Code
                </label>
                <div className="relative">
                  <ShieldCheck
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                    size={18}
                  />
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full bg-black/20 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-cyan-400 transition-colors text-center letter-spacing-2 text-lg"
                    placeholder="• • • • • •"
                    maxLength={6}
                  />
                </div>
              </div>
              {error && (
                <p className="text-red-400 text-sm text-center">{error}</p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  "Verify & Access"
                )}
              </button>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="w-full text-sm text-gray-500 hover:text-gray-300 transition-colors"
              >
                Re-send Code
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
