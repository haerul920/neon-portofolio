"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Coffee, Rocket, Users, Award } from "lucide-react";

export function About({ showLearnMore = true }: { showLearnMore?: boolean }) {
  const stats = [
    { icon: Coffee, value: "1000+", label: "Study Hours", color: "cyan" },
    {
      icon: Rocket,
      value: "10+",
      label: "Repositories",
      color: "purple",
    },
    {
      icon: Users,
      value: "8+",
      label: "Technologies Mastered",
      color: "cyan",
    },
    {
      icon: Award,
      value: "15+",
      label: "Certificates Earned",
      color: "purple",
    },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center px-6 py-24 relative"
    >
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Me
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative glass-strong rounded-3xl overflow-hidden border-2 border-cyan-400/30 glow-cyan">
              <Image
                src="/profile-pict.jpg"
                alt="software engineer"
                width={800}
                height={800}
                className="w-full h-auto"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-6 -right-6 glass-strong rounded-2xl p-6 border border-purple-400/30"
            >
              <div className="text-4xl mb-2">📖</div>
              <div className="text-sm text-gray-300">Student</div>
              <div className="text-xs text-gray-500">
                Universitas Hasanuddin
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-gray-300">Crafting Digital Excellence</h3>

            <p className="text-gray-400">
              I’m a Software Engineer driven by the challenge of turning complex
              problems into elegant digital solutions. My path in tech began
              with a fascination for how systems connect, which naturally grew
              into a career focused on building robust and scalable
              applications.
            </p>

            <p className="text-gray-400">
              I specialize in the modern web stack, with a deep focus on React,
              Node.js, and efficient database design. I believe in the power of
              clean code and thoughtful architecture to create software that
              doesn’t just function, but provides a seamless and reliable
              experience for every user.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass rounded-xl p-4">
                <div className="text-cyan-400 mb-2">Location</div>
                <div className="text-gray-300">Makassar, Indonesia</div>
              </div>
              <div className="glass rounded-xl p-4">
                <div className="text-purple-400 mb-2">Email</div>
                <div className="text-gray-300 text-sm">
                  haerulalgifar920@gmail.com
                </div>
              </div>
            </div>

            {showLearnMore && (
              <motion.a
                href="/about"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-lg glass-strong border border-cyan-400/30 hover:border-cyan-400/60 transition-all inline-block"
              >
                Learn More
              </motion.a>
            )}
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`glass-strong rounded-2xl p-6 text-center border ${
                stat.color === "cyan"
                  ? "border-cyan-400/30"
                  : "border-purple-400/30"
              }`}
            >
              <stat.icon
                className={`mx-auto mb-4 ${
                  stat.color === "cyan" ? "text-cyan-400" : "text-purple-400"
                }`}
                size={32}
              />
              <div
                className={`text-3xl mb-2 ${
                  stat.color === "cyan" ? "text-cyan-400" : "text-purple-400"
                }`}
              >
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
