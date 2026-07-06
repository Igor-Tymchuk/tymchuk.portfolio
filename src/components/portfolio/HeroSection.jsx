import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const HERO_IMAGE = "/hero-img.jpg";

export default function HeroSection() {
  const { t } = useLanguage();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const progress = Math.min(window.scrollY / window.innerHeight, 1);
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="hero"
      className="relative h-screen overflow-hidden bg-[#EBEBE3]"
    >
      {/* Structural grid lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-[8%] top-0 bottom-0 structural-line-v" />
        <div className="absolute right-[8%] top-0 bottom-0 structural-line-v" />
        <div className="absolute top-[40%] left-0 right-0 structural-line-h" />
      </div>

      {/* TYM — top left */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1], delay: 0.3 }}
        className="absolute top-24 md:top-28 left-6 md:left-12 z-10"
      >
        <h1
          className="font-heading text-[18vw] md:text-[12vw] leading-[0.85] tracking-[-0.02em] font-bold text-[#ffffff] select-none"
          style={{ WebkitTextStroke: "1.5px #080808" }}
        >
          TYM
        </h1>
      </motion.div>

      {/* CHUK — bottom right */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1], delay: 0.5 }}
        className="absolute bottom-20 md:bottom-24 right-6 md:right-12 z-10"
      >
        <h1
          className="font-heading text-[18vw] md:text-[12vw] leading-[0.85] tracking-[-0.02em] font-bold text-[#ffffff] select-none"
          style={{ WebkitTextStroke: "1.5px #080808" }}
        >
          CHUK
        </h1>
      </motion.div>

      {/* Center image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="relative w-[55vw] md:w-[28vw] h-[60vh] md:h-[65vh] overflow-hidden animate-wipe">
          <img
            src={HERO_IMAGE}
            alt="Glass prism refracting light in geometric patterns"
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>

      {/* Role badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="absolute bottom-32 md:bottom-32 left-6 md:left-12"
      >
        <p className="font-mono text-[10px] md:text-[11px] tracking-[0.3em] text-[#555550] mb-2">
          {t.hero.role}
        </p>
        <p className="font-body text-sm md:text-base text-[#555550] max-w-xs leading-relaxed">
          {t.hero.tagline}
        </p>
      </motion.div>

      {/* Coordinates metadata */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute top-28 md:top-32 right-6 md:right-12 text-right"
      >
        <p className="font-mono text-[9px] tracking-[0.2em] text-[#555550]/60">
          {t.hero.coords}
        </p>
        <p className="font-mono text-[9px] tracking-[0.2em] text-[#555550]/60 mt-1">
          {t.hero.location}
        </p>
      </motion.div>

      {/* Scroll indicator line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 2, delay: 1.5, ease: [0.77, 0, 0.175, 1] }}
          className="w-[0.5px] bg-[#080808]/30 origin-top"
          style={{ height: `${60 + scrollProgress * 40}px` }}
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="font-mono text-[8px] tracking-[0.4em] text-[#555550]/50 mt-3 mb-4"
        >
          {t.hero.scroll}
        </motion.p>
      </div>
    </section>
  );
}
