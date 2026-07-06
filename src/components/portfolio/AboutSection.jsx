import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const ABOUT_IMAGE = "/aboutme-img.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.08,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative bg-[#EBEBE3] py-24 md:py-40">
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
            {t.about.index}
          </span>
          <div className="w-12 h-[0.5px] bg-[#FF4D00]" />
          <span className="font-mono text-[10px] tracking-[0.4em] text-[#555550]">
            {t.about.label}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left: text content */}
          <div className="lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
              className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#080808] leading-[0.95] mb-10"
            >
              {t.about.heading1}
              <br />
              <span
                className="text-[#ffffff]"
                style={{ WebkitTextStroke: "1px #080808" }}
              >
                {t.about.heading2}
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-body text-lg md:text-xl text-[#080808] leading-[1.7] max-w-xl mb-6"
            >
              {t.about.bio1}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-body text-base text-[#555550] leading-[1.7] max-w-xl mb-14"
            >
              {t.about.bio2}
            </motion.p>

            {/* Soft skills */}
            <div>
              <p className="font-mono text-[10px] tracking-[0.3em] text-[#555550] mb-6">
                {t.about.softSkillsLabel}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-3">
                {t.about.softSkills.map((skill, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="flex items-center gap-3"
                  >
                    <span className="w-1.5 h-1.5 bg-[#FF4D00] flex-shrink-0" />
                    <span className="font-body text-sm text-[#080808]">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative overflow-hidden">
              <img
                src={ABOUT_IMAGE}
                alt="Concrete architecture with dramatic shadow play"
                className="w-full h-[400px] md:h-[550px] object-cover animate-wipe"
              />
              {/* Metadata overlay */}
              <div className="absolute bottom-4 left-4">
                <p className="font-mono text-[9px] tracking-[0.2em] text-white/70 bg-[#080808]/60 px-3 py-1.5">
                  {t.about.imageMeta}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
