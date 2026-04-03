"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download, Code2 } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-24 relative"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block"
            >
              <span className="px-4 py-2 rounded-full glass border border-cyan-400/30 text-cyan-400 text-sm">
                Available for Freelance
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl"
            >
              Hi, I'm{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 text-glow-cyan">
                Haerul Algifar
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-3xl md:text-4xl text-gray-300"
            >
              Software Engineer
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-gray-400 max-w-xl"
            >
              Software Engineer passionate about crafting elegant digital
              experiences. I combine clean code with creative solutions,
              specializing in React, Node.js, and the modern web.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="/projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 glow-cyan flex items-center gap-2 text-white"
              >
                View Projects
                <Code2 size={20} />
              </motion.a>

              <motion.a
                href="CV_HAERUL_ALGIFAR.pdf"
                download="CV_HAERUL_ALGIFAR.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-lg glass-strong flex items-center gap-2 hover:border-cyan-400/50 transition-colors text-gray-300"
              >
                Download CV
                <Download size={20} />
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex gap-4 pt-4"
            >
              {[
                { Icon: Github, href: "https://github.com/haerul920" },
                { Icon: Linkedin, href: "https://linkedin.com/in/haerul920" },
                { Icon: Mail, href: "mailto:haerul920@gmail.com" },
              ].map(({ Icon, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 rounded-lg glass hover:border-cyan-400/50 transition-all hover:glow-cyan"
                >
                  <Icon size={24} className="text-cyan-400" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - 3D Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative glass-strong rounded-3xl p-8 border-2 border-purple-500/30 glow-purple"
            >
              <div className="absolute top-4 left-4 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>

              <div className="mt-8 space-y-4 font-mono text-sm">
                <div className="text-purple-400">
                  <span className="text-cyan-400">const</span> softwareEngineer
                  = {"{"}
                </div>
                <div className="pl-4 text-gray-300">
                  name: <span className="text-green-400">"Haerul Algifar"</span>
                  ,
                </div>
                <div className="pl-4 text-gray-300">
                  skills:{" "}
                  <span className="text-yellow-400">
                    ["React", "Node.js", "TypeScript", "python", "javaScript"]
                  </span>
                  ,
                </div>
                <div className="pl-4 text-gray-300">
                  passion:{" "}
                  <span className="text-green-400">
                    "Building Amazing Things"
                  </span>
                  ,
                </div>
                <div className="pl-4 text-gray-300">
                  university:{" "}
                  <span className="text-cyan-400">Universitas Hasanuddin</span>
                </div>
                <div className="text-purple-400">{"}"}</div>
              </div>

              {/* Decorative elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-10 -right-10 w-20 h-20 border-2 border-cyan-400/30 rounded-lg"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-10 -left-10 w-16 h-16 border-2 border-purple-400/30 rounded-full"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
