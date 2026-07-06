import React from "react";
import { Github, Linkedin, Send } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#EBEBE3]">
      <div className="structural-line-h" />
      <div className="px-6 md:px-12 lg:px-20 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-[9px] tracking-[0.3em] text-[#555550]/60">
          {t.footer.text} — {new Date().getFullYear()}
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/Igor-Tymchuk"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#555550]/50 hover:text-[#FF4D00] transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/ihor-tymchuk"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#555550]/50 hover:text-[#FF4D00] transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="https://t.me/Tymchuk_Developer"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#555550]/50 hover:text-[#FF4D00] transition-colors"
          >
            <Send className="w-4 h-4" />
          </a>
        </div>

        <p className="font-mono text-[9px] tracking-[0.3em] text-[#555550]/40">
          50.4501° N, 30.5234° E
        </p>
      </div>
    </footer>
  );
}
