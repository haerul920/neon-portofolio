"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Trophy } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      type: "achievement",
      title: "2nd Runner-Up - Safe Food Creative Content Competition",
      company: "Badan Pengawas Obat dan Makanan (BPOM)",
      period: "2019",
      description: "Competition Winner",
      color: "cyan",
    },
    {
      type: "education",
      title: "Math and Science",
      company: "SMA Negeri 5 Gowa",
      period: "2022 - 2025",
      description: "Studied Math and Science.",
      color: "purple",
    },
    {
      type: "experience",
      title: "Student Council President",
      company: "SMA Negeri 5 Gowa",
      period: "2023-2024",
      description: "Organizational Leaders",
      color: "cyan",
    },
    {
      type: "education",
      title: "Informatics Engineering",
      company: "Universitas Hasanuddin",
      period: "2025 - Now",
      description: "Studied Informatics Engineering.",
      color: "purple",
    },
    {
      type: "experience",
      title: "IT & Operational",
      company: "ITB for South Sulawesi (IFOS)",
      period: "2025 - Now",
      description:
        "Collaborate with the team to resolve technical issues as part of the IFOS scholarship program.",
      color: "cyan",
    },
    {
      type: "education",
      title: "Pijak in collaboration with IBM SkillsBuild",
      company: "Dicoding with IBM SkillsBuild",
      period: "2026",
      description: "Studied Artificial Intelligence.",
      color: "purple",
    },
    // {
    //   type: "education",
    //   title: "Master of Computer Science",
    //   company: "Stanford University",
    //   period: "2018 - 2020",
    //   description:
    //     "Specialized in Software Engineering and Artificial Intelligence. GPA: 3.9/4.0",
    //   color: "cyan",
    // },
    // {
    //   type: "work",
    //   title: "Junior Developer",
    //   company: "StartUp Ventures",
    //   period: "2018 - 2020",
    //   description:
    //     "Developed and maintained multiple client projects, gained experience in agile methodologies.",
    //   color: "purple",
    // },
    // {
    //   type: "education",
    //   title: "Bachelor of Computer Science",
    //   company: "MIT",
    //   period: "2014 - 2018",
    //   description:
    //     "Graduated with honors. Focus on Web Development and Database Systems.",
    //   color: "cyan",
    // },
  ];

  return (
    <section
      id="experience"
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
            Career{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Path
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            My educational journey and academic background
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-cyan-400 via-purple-500 to-cyan-400 hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className="flex-1">
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className={`glass-strong rounded-2xl p-6 border ${
                      exp.color === "cyan"
                        ? "border-cyan-400/30 hover:border-cyan-400/60"
                        : "border-purple-400/30 hover:border-purple-400/60"
                    } transition-all duration-300 ${
                      index % 2 === 0 ? "md:text-right" : "md:text-left"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3 justify-start md:justify-start">
                      <div
                        className={`p-2 rounded-lg ${
                          exp.color === "cyan"
                            ? "bg-cyan-400/10 text-cyan-400"
                            : "bg-purple-400/10 text-purple-400"
                        }`}
                      >
                        {exp.type === "achievement" ? (
                          <Trophy size={20} />
                        ) : exp.type === "experience" ? (
                          <Briefcase size={20} />
                        ) : (
                          <GraduationCap size={20} />
                        )}
                      </div>
                      <span
                        className={`text-sm px-3 py-1 rounded-full ${
                          exp.color === "cyan"
                            ? "bg-cyan-400/10 text-cyan-400"
                            : "bg-purple-400/10 text-purple-400"
                        }`}
                      >
                        {exp.period}
                      </span>
                    </div>

                    <h4 className="mb-2 text-gray-200">{exp.title}</h4>
                    <div
                      className={`mb-3 ${
                        exp.color === "cyan"
                          ? "text-cyan-400"
                          : "text-purple-400"
                      }`}
                    >
                      {exp.company}
                    </div>
                    <p className="text-gray-400 text-sm">{exp.description}</p>
                  </motion.div>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`w-6 h-6 rounded-full border-4 ${
                      exp.color === "cyan"
                        ? "bg-cyan-400 border-cyan-400/30"
                        : "bg-purple-400 border-purple-400/30"
                    } shadow-lg ${
                      exp.color === "cyan"
                        ? "shadow-cyan-400/50"
                        : "shadow-purple-400/50"
                    }`}
                  />
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-strong rounded-2xl p-8"
        >
          <h3 className="mb-8 text-center text-gray-300">Certifications</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Career Management Essentials (IBM)",
                year: "2025",
                color: "cyan",
              },
              {
                name: "Prompt Engineering (Dicoding Indonesia)",
                year: "2025",
                color: "purple",
              },
              {
                name: "Belajar Back-End (Dicoding Indonesia)",
                year: "2025",
                color: "cyan",
              },
            ].map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`glass rounded-xl p-6 text-center border ${
                  cert.color === "cyan"
                    ? "border-cyan-400/30"
                    : "border-purple-400/30"
                }`}
              >
                <div
                  className={`text-2xl mb-2 ${
                    cert.color === "cyan" ? "text-cyan-400" : "text-purple-400"
                  }`}
                >
                  🏆
                </div>
                <div className="text-gray-200 mb-1">{cert.name}</div>
                <div className="text-sm text-gray-500">{cert.year}</div>
              </motion.div>
            ))}
          </div>
        </motion.div> */}
      </div>
    </section>
  );
}
