"use client";

import { motion } from "framer-motion";
import { About } from "@/src/components/About";
import {
  GraduationCap,
  Briefcase,
  Trophy,
  Users,
  Code2,
  Wrench,
  Heart,
} from "lucide-react";

export default function AboutPage() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen pb-16">
      <About showLearnMore={false} />
      <div className="max-w-4xl mx-auto space-y-24 px-6">
        {/* Education Section */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="text-cyan-400" size={32} />
            <h2 className="text-2xl font-bold">Education</h2>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.div
              variants={item}
              className="glass-strong rounded-2xl p-6 border border-cyan-400/20"
            >
              <div className="flex flex-col md:flex-row justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-200">
                    SMA Negeri 5 Gowa - MIPA
                  </h3>
                  <p className="text-gray-400">High School Diploma</p>
                </div>
                <div className="text-cyan-400 font-mono mt-2 md:mt-0">
                  2022 - 2024
                </div>
              </div>
              <p className="text-gray-300">
                A high-achieving graduate with a strong track record of student
                leadership.
              </p>
            </motion.div>

            <motion.div
              variants={item}
              className="glass-strong rounded-2xl p-6 border border-purple-400/20"
            >
              <div className="flex flex-col md:flex-row justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-200">
                    Hasanuddin University
                  </h3>
                  <p className="text-gray-400">Informatics Engineering</p>
                </div>
                <div className="text-purple-400 font-mono mt-2 md:mt-0">
                  2025 - Present
                </div>
              </div>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  Studying the fundamentals of Computer Science with a focus on
                  Algorithms, Data Structures, and Computational Mathematics.
                </li>
                <li>
                  Developing a deep understanding of systematic programming
                  logic for complex problem solving.
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </section>

        {/* Organizational History */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <Users className="text-purple-400" size={32} />
            <h2 className="text-2xl font-bold">Organizational History</h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-2xl p-6 border border-purple-400/20"
          >
            <div className="flex flex-col md:flex-row justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-200">
                President of the Student Council
              </h3>
              <div className="text-purple-400 font-mono">2023 - 2024</div>
            </div>
            <div className="text-cyan-400 mb-4">SMA Negeri 5 Gowa</div>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>
                Honing public speaking and team management skills through
                organizing various educational and social activities within the
                school environment.
              </li>
              <li>
                Cultivating high levels of discipline and responsibility, traits
                now reflected in punctuality in completing assignments.
              </li>
            </ul>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="text-cyan-400" size={32} />
            <h2 className="text-2xl font-bold">Experience</h2>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.div
              variants={item}
              className="glass-strong rounded-2xl p-6 border border-cyan-400/20"
            >
              <div className="flex flex-col md:flex-row justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-200">
                  IT & Operations
                </h3>
                <div className="text-cyan-400 font-mono">2025 - Present</div>
              </div>
              <div className="text-purple-400 mb-4">IFOS X ITB '79</div>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  Collaborating with the team in designing and building the
                  official event website as the main information center.
                </li>
                <li>
                  Managing the digital registration and participant data
                  management system, ensuring the accuracy of data input.
                </li>
                <li>
                  Handling prompt technical troubleshooting in the field during
                  the event.
                </li>
              </ul>
            </motion.div>

            <motion.div
              variants={item}
              className="glass-strong rounded-2xl p-6 border border-cyan-400/20"
            >
              <div className="flex flex-col md:flex-row justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-200">
                  IBM SkillsBuild x Dicoding - Pijak Program
                </h3>
                <div className="text-cyan-400 font-mono">2026</div>
              </div>
              <div className="text-purple-400 mb-4">Awardee & Participant</div>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  Selected as a recipient of an intensive training scholarship
                  with a global industry-standard curriculum from IBM.
                </li>
                <li>
                  Learn the fundamentals of Artificial Intelligence, Python
                  Programming, and Data Science.
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </section>

        {/* Expertise Section */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <Code2 className="text-purple-400" size={32} />
            <h2 className="text-2xl font-bold">Expertise</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass rounded-xl p-6 border border-purple-400/20"
            >
              <div className="flex items-center gap-2 mb-4 text-purple-400">
                <Code2 size={24} />
                <h3 className="font-bold">Programming & Tech</h3>
              </div>
              <ul className="space-y-2 text-gray-300">
                <li>Python</li>
                <li>HTML, CSS, JavaScript</li>
                <li>C++</li>
                <li>Git</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass rounded-xl p-6 border border-cyan-400/20"
            >
              <div className="flex items-center gap-2 mb-4 text-cyan-400">
                <Wrench size={24} />
                <h3 className="font-bold">Tools</h3>
              </div>
              <ul className="space-y-2 text-gray-300">
                <li>VS Code</li>
                <li>Graphic Design (Figma, Canva)</li>
                <li>Video Editing (CapCut)</li>
                <li>Word, Excel, PowerPoint</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="glass rounded-xl p-6 border border-purple-400/20"
            >
              <div className="flex items-center gap-2 mb-4 text-purple-400">
                <Heart size={24} />
                <h3 className="font-bold">Soft Skills</h3>
              </div>
              <ul className="space-y-2 text-gray-300">
                <li>Leadership</li>
                <li>Problem Solving</li>
                <li>Communication</li>
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Achievements Section */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <Trophy className="text-yellow-400" size={32} />
            <h2 className="text-2xl font-bold">
              Achievements & Certifications
            </h2>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.div
              variants={item}
              className="glass-strong rounded-2xl p-6 border border-yellow-400/20"
            >
              <h3 className="text-lg font-bold text-gray-200 mb-2">
                2nd Runner-Up - Safe Food Creative Content Competition
              </h3>
              <p className="text-cyan-400 text-sm mb-2">
                South Sulawesi Provincial Level
              </p>
              <p className="text-gray-300">
                Demonstrated high creativity in visual storytelling and mastery
                of multimedia tools.
              </p>
            </motion.div>

            <motion.div
              variants={item}
              className="glass-strong rounded-2xl p-6 border border-yellow-400/20"
            >
              <h3 className="text-lg font-bold text-gray-200 mb-2">
                Google Cloud Skills Boost
              </h3>
              <p className="text-cyan-400 text-sm mb-2">25+ Badges</p>
              <p className="text-gray-300">
                Deepened understanding of the fundamentals of Cloud Computing
                and Generative AI through a series of intensive lab exercises.
              </p>
            </motion.div>

            <motion.div
              variants={item}
              className="glass-strong rounded-2xl p-6 border border-yellow-400/20"
            >
              <h3 className="text-lg font-bold text-gray-200 mb-2">
                Dicoding Academy Graduate
              </h3>
              <p className="text-cyan-400 text-sm mb-2">10+ Certificates</p>
              <p className="text-gray-300">
                Graduated from various programming classes ranging from Basic to
                Intermediate levels (AI, Web, & Back-End).
              </p>
            </motion.div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
