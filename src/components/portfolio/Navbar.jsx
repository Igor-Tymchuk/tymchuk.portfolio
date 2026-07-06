import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { generateResumePDF } from "@/lib/resumeGenerator";

export default function Navbar() {
  const { t, lang, changeLang, languages } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const NAV_ITEMS = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.skills, href: "#skills" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // const handleResume = () => {
  //   generateResumePDF();
  // };

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-[#EBEBE3]/90 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-12 py-5">
          <a
            href="#hero"
            className="font-mono text-xs tracking-[0.3em] text-[#080808]"
          >
            IHOR<span className="text-[#FF4D00]">.</span>TYMCHUK
          </a>

          {/* Desktop nav */}
          <div className="hidden min-[900px]:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-mono text-[11px] tracking-[0.2em] text-[#555550] hover:text-[#080808] transition-colors duration-300"
              >
                {item.label}
              </a>
            ))}

            {/* Resume button */}
            <a
              className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#080808] border border-[#080808]/20 hover:border-[#FF4D00] hover:text-[#FF4D00] px-2 py-2 transition-all duration-300"
              href="/Tymchuk_FullStack_CV_Resume.pdf"
            >
              <Download className="w-3 h-3" />
              {t.nav.resume}
            </a>

            {/* Language selector */}
            <div className="flex items-center gap-1">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => changeLang(l.code)}
                  className={`font-mono text-[11px] tracking-[0.15em] px-0.5 py-1.5 transition-colors ${
                    lang === l.code
                      ? "text-[#FF4D00] font-semibold"
                      : "text-[#555550]/50 hover:text-[#080808]"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile: language + hamburger */}
          <div className="min-[900px]:hidden flex items-center gap-2">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => changeLang(l.code)}
                className={`font-mono text-[11px] tracking-[0.1em] px-1 py-2 transition-colors ${
                  lang === l.code
                    ? "text-[#FF4D00] font-semibold"
                    : "text-[#555550]/50 hover:text-[#080808]"
                }`}
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex flex-col gap-1.5 p-2"
              aria-label="Menu"
            >
              <span
                className={`block w-6 h-[1px] bg-[#080808] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[3.5px]" : ""}`}
              />
              <span
                className={`block w-6 h-[1px] bg-[#080808] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""}`}
              />
            </button>
          </div>
        </div>
        <div className="structural-line-h" />
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#EBEBE3] flex flex-col items-center justify-center gap-10"
          >
            {NAV_ITEMS.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="font-heading text-3xl tracking-[0.2em] text-[#080808] hover:text-[#FF4D00] transition-colors"
              >
                {item.label}
              </motion.a>
            ))}
            <motion.a
              onClick={() => {
                setMenuOpen(false);
              }}
              href="/Tymchuk_FullStack_CV_Resume.pdf"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: NAV_ITEMS.length * 0.1 }}
              className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#FF4D00] border border-[#FF4D00] px-6 py-3"
            >
              <Download className="w-4 h-4" />
              {t.nav.resume}
            </motion.a>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (NAV_ITEMS.length + 1) * 0.1 }}
              className="flex items-center gap-4"
            >
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => changeLang(l.code)}
                  className={`font-mono text-sm tracking-[0.15em] ${
                    lang === l.code ? "text-[#FF4D00]" : "text-[#555550]"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
