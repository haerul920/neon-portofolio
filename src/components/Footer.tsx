"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Heart } from "lucide-react";

import { usePathname } from "next/navigation";

import { useState } from "react";

export function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  if (pathname?.startsWith("/admin")) return null;

  async function handleSubscribe() {
    if (!email) return;
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(data.message);
        setEmail("");
      } else {
        setMessage(data.error || "Failed to subscribe.");
      }
    } catch (error) {
      setMessage("Something went wrong.");
    }
    setLoading(false);
  }

  return (
    <footer className="relative px-6 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <motion.div className="text-2xl mb-4" whileHover={{ scale: 1.05 }}>
              <span className="text-cyan-400">{"<"}</span>
              <span>Haerul</span>
              <span className="text-purple-400">{"/>"}</span>
            </motion.div>
            <p className="text-gray-400 text-sm">
              Software Engineer crafting elegant digital experiences with modern
              technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-300 mb-4">Quick Links</h4>
            <div className="space-y-2">
              {[
                { name: "Home", path: "/" },
                { name: "About", path: "/about" },
                { name: "Blog", path: "/blog" },
                { name: "Projects", path: "/projects" },
                { name: "Achievements", path: "/achievements" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <Link key={link.name} href={link.path} className="block w-fit">
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
                  >
                    {link.name}
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-gray-300 mb-4">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to get updates on my latest projects and tech insights.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-2 rounded-lg glass border border-cyan-400/30 focus:border-cyan-400 focus:outline-none text-gray-200 text-sm"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubscribe}
                disabled={loading}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 text-sm disabled:opacity-50"
              >
                {loading ? "..." : "Subscribe"}
              </motion.button>
            </div>
            {message && (
              <p
                className={`text-xs mt-2 ${
                  message.includes("Success") ||
                  message.includes("Verification")
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {message}
              </p>
            )}
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm flex items-center gap-2">
              Made by Haerul Algifar
            </p>
            <p className="text-gray-400 text-sm">© 2025 All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
