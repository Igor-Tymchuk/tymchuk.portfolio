import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

export default function SkillsSection() {
  const { t } = useLanguage();

  const SKILL_CATEGORIES = [
    {
      title: t.skills.categories.LANGUAGES,
      items: ["HTML5", "CSS3", "JavaScript", "TypeScript"],
    },
    {
      title: t.skills.categories.FRAMEWORKS,
      items: [
        "React.JS",
        "Next.JS",
        "Node.JS",
        "Express.JS",
        "Redux",
        "React Router",
        "Sass",
        "Tailwind",
      ],
    },
    {
      title: t.skills.categories.TOOLS,
      items: [
        "Git",
        "GitHub",
        "Figma",
        "VSCode",
        "Vite",
        "NPM",
        "Postman",
        "Vercel",
        "Swagger",
      ],
    },
    {
      title: t.skills.categories["DATA & API"],
      items: ["MongoDB", "REST API", "ChatGPT", "AI Tools"],
    },
  ];

  return (
    <section id="skills" className="relative bg-[#EBEBE3] py-24 md:py-40">
      <div className="structural-line-h" />

      <div className="px-6 md:px-12 lg:px-20 pt-16 md:pt-24">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16 md:mb-24"
        >
          <span className="font-mono text-[10px] tracking-[0.4em] text-[#FF4D00]">
            {t.skills.index}
          </span>
          <div className="w-12 h-[0.5px] bg-[#FF4D00]" />
          <span className="font-mono text-[10px] tracking-[0.4em] text-[#555550]">
            {t.skills.label}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
          className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#080808] leading-[0.95] mb-16 md:mb-24"
        >
          {t.skills.heading1}
          <br />
          <span
            className="text-[#ffffff]"
            style={{ WebkitTextStroke: "1px #080808" }}
          >
            {t.skills.heading2}
          </span>
        </motion.h2>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: catIdx * 0.12 }}
              className="border-t border-l border-[#080808]/10 p-8 md:p-10 group hover:bg-[#080808] transition-colors duration-500"
            >
              <p className="font-mono text-[10px] tracking-[0.3em] text-[#FF4D00] mb-8 group-hover:text-[#FF4D00]">
                // {category.title}
              </p>

              <div className="space-y-4">
                {category.items.map((skill, i) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIdx * 0.12 + i * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <span className="font-mono text-[9px] text-[#555550]/50 group-hover:text-white/30 w-4">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-sm text-[#080808] group-hover:text-[#EBEBE3] transition-colors duration-500">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
