"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Smartphone,
  Layout,
  Server,
  GitBranch,
  VideoIcon,
} from "lucide-react";

export function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      icon: Layout,
      skills: [
        "React",
        "TypeScript",
        "Next.js",
        "Tailwind CSS",
        // "Redux",
        // "Vue.js",
      ],
      color: "cyan",
    },
    {
      title: "Backend",
      icon: Server,
      skills: [
        "Node.js",
        // "Express",
        "Python",
        // "Django",
        "REST API",
        // "GraphQL"
      ],
      color: "purple",
    },
    {
      title: "Database",
      icon: Database,
      skills: [
        // "MongoDB",
        // "PostgreSQL",
        "MySQL",
        // "Redis",
        "Firebase",
        "Supabase",
      ],
      color: "cyan",
    },
    {
      title: "Mobile",
      icon: Smartphone,
      skills: [
        // "React Native",
        "Flutter",
        "iOS",
        "Android",
        // "Expo",
        // "PWA"
      ],
      color: "purple",
    },
    {
      title: "Video Editig & Design",
      icon: VideoIcon,
      skills: ["CapCut", "Alight Motion", "Figma", "Canva", "Affinity"],
      color: "cyan",
    },
    // {
    //   title: "DevOps",
    //   icon: GitBranch,
    //   skills: ["Docker", "AWS", "CI/CD", "Kubernetes", "Nginx", "Jenkins"],
    //   color: "cyan",
    // },
    {
      title: "Programming Tools",
      icon: Code2,
      skills: ["Git", "VS Code", "GitHub", "Android Studio"],
      color: "purple",
    },
  ];

  return (
    <section
      id="skills"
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
            My{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Skills
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern web applications
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`glass-strong rounded-2xl p-6 border ${
                category.color === "cyan"
                  ? "border-cyan-400/30 hover:border-cyan-400/60 hover:glow-cyan"
                  : "border-purple-400/30 hover:border-purple-400/60 hover:glow-purple"
              } transition-all duration-300`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`p-3 rounded-xl ${
                    category.color === "cyan"
                      ? "bg-cyan-400/10 text-cyan-400"
                      : "bg-purple-400/10 text-purple-400"
                  }`}
                >
                  <category.icon size={24} />
                </div>
                <h4 className="text-gray-200">{category.title}</h4>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skillIndex}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                    whileHover={{ scale: 1.1 }}
                    className={`px-3 py-1 rounded-lg text-sm ${
                      category.color === "cyan"
                        ? "bg-cyan-400/10 text-cyan-400 border border-cyan-400/30"
                        : "bg-purple-400/10 text-purple-400 border border-purple-400/30"
                    }`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skill Bars
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-strong rounded-2xl p-8"
        >
          <h3 className="mb-8 text-center text-gray-300">Proficiency Levels</h3>
          <div className="space-y-6 max-w-3xl mx-auto">
            {[
              { name: "React & TypeScript", level: 95, color: "cyan" },
              { name: "Node.js & Express", level: 90, color: "purple" },
              { name: "UI/UX Design", level: 85, color: "cyan" },
              { name: "Database Management", level: 88, color: "purple" },
              { name: "DevOps & Cloud", level: 82, color: "cyan" },
            ].map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300">{skill.name}</span>
                  <span
                    className={
                      skill.color === "cyan"
                        ? "text-cyan-400"
                        : "text-purple-400"
                    }
                  >
                    {skill.level}%
                  </span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className={`h-full rounded-full ${
                      skill.color === "cyan"
                        ? "bg-gradient-to-r from-cyan-400 to-cyan-600"
                        : "bg-gradient-to-r from-purple-400 to-purple-600"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div> */}
      </div>
    </section>
  );
}
