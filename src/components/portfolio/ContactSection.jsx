import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Phone, Linkedin, Send, Github } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function ContactSection() {
  const { t } = useLanguage();
  const [overlayOpen, setOverlayOpen] = useState(false);

  const CONTACTS = [
    {
      icon: Mail,
      label: t.contact.contacts.email,
      value: "tymchuk.developer@gmail.com",
      href: "mailto:tymchuk.developer@gmail.com",
    },
    {
      icon: Phone,
      label: t.contact.contacts.phone,
      value: "+38 (096) 131-22-45",
      href: "tel:+380961312245",
    },
    {
      icon: Linkedin,
      label: t.contact.contacts.linkedin,
      value: "ihor-tymchuk",
      href: "https://www.linkedin.com/in/ihor-tymchuk",
    },
    {
      icon: Send,
      label: t.contact.contacts.telegram,
      value: "@Tymchuk_Developer",
      href: "https://t.me/Tymchuk_Developer",
    },
    {
      icon: Github,
      label: t.contact.contacts.github,
      value: "Igor-Tymchuk",
      href: "https://github.com/Igor-Tymchuk",
    },
  ];

  return (
    <>
      <section id="contact" className="relative bg-[#EBEBE3]">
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
              {t.contact.index}
            </span>
            <div className="w-12 h-[0.5px] bg-[#FF4D00]" />
            <span className="font-mono text-[10px] tracking-[0.4em] text-[#555550]">
              {t.contact.label}
            </span>
          </motion.div>
        </div>

        {/* Giant CTA button */}
        <motion.button
          onClick={() => setOverlayOpen(true)}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="w-full py-28 md:py-40 bg-[#EBEBE3] group cursor-pointer border-t border-b border-[#080808]/10 relative overflow-hidden block"
        >
          {/* Smooth orange background fade on hover */}
          <div className="absolute inset-0 bg-[#FF4D00] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.77, 0, 0.175, 1] }}
              className="font-heading text-5xl md:text-8xl lg:text-[10rem] font-bold tracking-tight text-[#080808] group-hover:text-[#EBEBE3] transition-colors duration-700 text-center leading-none"
            >
              {t.contact.cta}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-mono text-[10px] md:text-[11px] tracking-[0.4em] text-[#555550] group-hover:text-[#EBEBE3]/70 transition-colors duration-700 mt-6 text-center"
            >
              {t.contact.ctaSub}
            </motion.p>
          </div>
        </motion.button>
      </section>

      {/* Full-screen contact overlay */}
      <AnimatePresence>
        {overlayOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 bg-[#080808] flex flex-col"
          >
            {/* Close */}
            <div className="flex justify-between items-center px-6 md:px-12 py-6">
              <span className="font-mono text-[10px] tracking-[0.4em] text-[#EBEBE3]/40">
                {t.contact.overlayLabel}
              </span>
              <button
                onClick={() => setOverlayOpen(false)}
                className="w-10 h-10 flex items-center justify-center text-[#EBEBE3]/60 hover:text-[#FF4D00] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center px-6 md:px-12">
              <motion.h3
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="font-heading text-4xl md:text-6xl font-bold text-[#EBEBE3] tracking-tight text-center mb-4"
              >
                {t.contact.overlayTitle1}
                <br />
                <span
                  className="text-transparent"
                  style={{ WebkitTextStroke: "1px #EBEBE3" }}
                >
                  {t.contact.overlayTitle2}
                </span>
              </motion.h3>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="font-body text-sm text-[#EBEBE3]/50 text-center mb-14 max-w-md"
              >
                {t.contact.overlaySub}
              </motion.p>

              {/* Contact links */}
              <div className="w-full max-w-lg space-y-0">
                {CONTACTS.map((contact, i) => (
                  <motion.a
                    key={i}
                    href={contact.href}
                    target={
                      contact.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      contact.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="flex items-center justify-between py-5 border-b border-[#EBEBE3]/10 hover:border-[#FF4D00]/50 group transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <contact.icon className="w-4 h-4 text-[#EBEBE3]/30 group-hover:text-[#FF4D00] transition-colors" />
                      <span className="font-mono text-[10px] tracking-[0.3em] text-[#EBEBE3]/40">
                        {contact.label}
                      </span>
                    </div>
                    <span className="font-body text-sm text-[#EBEBE3] group-hover:text-[#FF4D00] transition-colors">
                      {contact.value}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Bottom metadata */}
            <div className="px-6 md:px-12 py-6 flex justify-between">
              <span className="font-mono text-[9px] tracking-[0.2em] text-[#EBEBE3]/20">
                {t.contact.footerLeft}
              </span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-[#EBEBE3]/20">
                © 2024
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
