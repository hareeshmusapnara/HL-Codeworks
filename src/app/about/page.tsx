"use client";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { founders } from "@/lib/data";
import { CheckCircle, Target, Zap, Heart } from "lucide-react";

const values = [
  { icon: <Target size={22} />, title: "Client-First", desc: "Your goals drive every decision we make." },
  { icon: <Zap size={22} />, title: "Performance", desc: "Fast, optimized code that scales with your business." },
  { icon: <Heart size={22} />, title: "Passion", desc: "We genuinely love building great digital products." },
  { icon: <CheckCircle size={22} />, title: "Quality", desc: "Clean code, pixel-perfect design, every time." },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="section-padding text-center relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/3 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl" />
        </div>
        <div className="max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
            className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full mb-4"
          >
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold text-white mb-5"
          >
            Two Developers,{" "}
            <span className="gradient-text">One Vision</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-lg leading-relaxed"
          >
            HL Codeworks was founded by Harish and Latha — two passionate full stack developers who believe every business deserves a powerful online presence. We combine technical excellence with creative design to deliver websites that truly work.
          </motion.p>
        </div>
      </section>

      {/* Founders */}
      <section className="section-padding bg-brand-card/40">
        <div className="max-w-5xl mx-auto">
          <SectionHeading tag="The Team" title="Meet the" highlight="Founders" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {founders.map((f, i) => (
              <motion.div
                key={f.name}
                initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="card-glass p-8 hover:border-blue-500/40 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-2xl gradient-btn flex items-center justify-center text-3xl shadow-lg shadow-purple-500/20">
                    {f.emoji}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{f.name}</h3>
                    <p className="text-blue-400 text-sm">{f.role}</p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">{f.bio}</p>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {f.skills.map((s) => (
                      <span key={s} className="text-xs bg-white/10 text-gray-300 border border-white/10 px-3 py-1 rounded-full">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding max-w-5xl mx-auto">
        <SectionHeading tag="Why Us" title="Our Core" highlight="Values" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-glass p-6 text-center hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl gradient-btn flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-purple-500/20">
                {v.icon}
              </div>
              <h4 className="font-bold text-white mb-2">{v.title}</h4>
              <p className="text-gray-400 text-sm">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills Bar */}
      <section className="section-padding bg-brand-card/40">
        <div className="max-w-3xl mx-auto">
          <SectionHeading tag="Expertise" title="Our" highlight="Tech Stack" />
          {[
            { label: "React / Next.js", pct: 95 },
            { label: "Tailwind CSS / UI Design", pct: 92 },
            { label: "Node.js / Backend", pct: 85 },
            { label: "PostgreSQL / MongoDB", pct: 88 },
            { label: "React Native / Mobile", pct: 78 },
          ].map((skill, i) => (
            <motion.div
              key={skill.label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="mb-6"
            >
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-300 font-medium">{skill.label}</span>
                <span className="text-blue-400 font-semibold">{skill.pct}%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.1 + 0.3, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
