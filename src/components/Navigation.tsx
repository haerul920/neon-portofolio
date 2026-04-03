"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) return null;

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Projects", href: "/projects" },
    { name: "Achievements", href: "/achievements" },
    // { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      >
        <div className="max-w-7xl mx-auto glass-strong rounded-2xl px-6 py-4 flex items-center justify-between">
          <motion.div
            className="text-2xl tracking-tight"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-cyan-400">{"<"}</span>
            <span>Haerul</span>
            <span className="text-purple-400">{"/>"}</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                className={`transition-colors ${
                  isActive(item.href)
                    ? "text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]"
                    : "text-gray-300 hover:text-cyan-400"
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.name}
              </motion.a>
            ))}
            <motion.a
              href="/contact"
              className={`px-6 py-2 rounded-lg transition-all ${
                pathname === "/contact"
                  ? "bg-gradient-to-r from-cyan-400 to-purple-400 ring-2 ring-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]"
                  : "bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 glow-cyan"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-cyan-400"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          className="fixed top-20 right-6 z-40 md:hidden glass-strong rounded-2xl p-6 w-64"
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`transition-colors py-2 ${
                  isActive(item.href)
                    ? "text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]"
                    : "text-gray-300 hover:text-cyan-400"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <a
              href="/contact"
              className={`mt-4 px-6 py-2 rounded-lg transition-all text-center block ${
                pathname === "/contact"
                  ? "bg-gradient-to-r from-cyan-400 to-purple-400 ring-2 ring-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]"
                  : "bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400"
              }`}
            >
              Contact
            </a>
          </div>
        </motion.div>
      )}
    </>
  );
}
