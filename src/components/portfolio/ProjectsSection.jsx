import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, ExternalLink } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const PROJECT_IMAGES = [
  "/digital.jpg",
  "/victory.jpg",
  "/aqua.jpg",
  "/portfolio.jpg",
];

const PROJECT_LINKS = [
  {
    github: "https://github.com/Igor-Tymchuk/tymchuk.digital",
    live: "https://tymchuk-digital.vercel.app/",
  },
  {
    github: "https://github.com/Igor-Tymchuk/stp-7969",
    live: "https://igor-tymchuk.github.io/stp-7969/",
  },
  {
    github: "https://github.com/Igor-Tymchuk/aquacoders-backend",
    live: "https://aquacoders.vercel.app/",
  },
  {
    github: "https://github.com/Igor-Tymchuk/infinity-team",
    live: "https://igor-tymchuk.github.io/infinity-team/",
  },
];

const PROJECT_TECH = [
  ["JavaScript", "Next", "Tailwind", "Vite"],
  ["HTML5", "CSS3", "JavaScript", "Sass"],
  [
    "Node.JS",
    "Express.JS",
    "MongoDB",
    "Swagger",
    "OAuth2",
    "JavaScript",
    "React",
    "Redux",
  ],
  ["HTML5", "CSS3", "JavaScript", "Vite"],
];

export default function ProjectsSection() {
  const { t } = useLanguage();
  const scrollRef = useRef(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const projects = t.projects.projects.map((p, i) => ({
    ...p,
    ...PROJECT_LINKS[i],
    image: PROJECT_IMAGES[i],
    tech: PROJECT_TECH[i],
  }));

  const scroll = (direction) => {
    if (!scrollRef.current) return;

    const amount = window.innerWidth * 0.5;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section id="projects" className="relative bg-[#EBEBE3] py-24 md:py-40">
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
            {t.projects.index}
          </span>
          <div className="w-12 h-[0.5px] bg-[#FF4D00]" />
          <span className="font-mono text-[10px] tracking-[0.4em] text-[#555550]">
            {t.projects.label}
          </span>
        </motion.div>

        <div className="flex items-end justify-between mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
            className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#080808] leading-[0.95]"
          >
            {t.projects.heading1}
            <br />
            <span
              className="text-[#ffffff]"
              style={{ WebkitTextStroke: "1px #080808" }}
            >
              {t.projects.heading2}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="hidden md:block font-mono text-[10px] tracking-[0.2em] text-[#555550]"
          >
            {t.projects.scrollHint}
          </motion.p>
        </div>
      </div>

      {/* Scroll wrapper */}
      <div className="relative px-6 md:px-12 lg:px-20">
        {/* Left button */}
        <button
          onClick={() => scroll("left")}
          className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-[#080808] text-[#EBEBE3] w-11 h-11 items-center justify-center hover:bg-[#FF4D00] transition-colors"
        >
          ←
        </button>

        {/* Right button */}
        <button
          onClick={() => scroll("right")}
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-[#080808] text-[#EBEBE3] w-11 h-11 items-center justify-center hover:bg-[#FF4D00] transition-colors"
        >
          →
        </button>

        {/* Horizontal scroll gallery */}
        <div
          ref={scrollRef}
          className="flex gap-6 md:gap-10 overflow-x-auto hide-scrollbar pb-8 snap-x snap-mandatory"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="flex-shrink-0 w-[85vw] md:w-[55vw] lg:w-[42vw] group cursor-pointer snap-start"
            >
              {/* Project plate */}
              <div className="relative overflow-hidden bg-[#080808]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-[50vh] md:h-[65vh] object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />

                {/* Category badge */}
                <div className="absolute top-5 left-5">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-[#EBEBE3] bg-[#080808]/70 px-3 py-1.5 backdrop-blur-sm">
                    {project.category.toUpperCase()}
                  </span>
                </div>

                {/* Tech stack tooltip */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: hoveredIdx === idx ? 1 : 0,
                    y: hoveredIdx === idx ? 0 : 10,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-5 left-5 right-5"
                >
                  <div className="bg-[#080808]/80 backdrop-blur-sm p-4">
                    <p className="font-mono text-[9px] tracking-[0.3em] text-[#FF4D00] mb-2">
                      {t.projects.techLabel}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[10px] text-[#EBEBE3]/80 border border-[#EBEBE3]/20 px-2 py-1"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Info */}
              <div className="mt-6 md:mt-8">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-heading text-2xl md:text-3xl font-bold tracking-tight text-[#080808]">
                    {project.title}
                  </h3>
                  <ArrowRight className="w-5 h-5 text-[#555550] group-hover:text-[#FF4D00] group-hover:translate-x-1 transition-all duration-300 flex-shrink-0 mt-1" />
                </div>

                <p className="font-body text-sm text-[#555550] leading-[1.6] mb-5 max-w-md">
                  {project.description}
                </p>

                <div className="flex items-center gap-5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#555550] hover:text-[#080808] transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    {t.projects.codeBtn}
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#FF4D00] hover:text-[#080808] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {t.projects.liveBtn}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}

          <div className="flex-shrink-0 w-10" />
        </div>
      </div>
    </section>
  );
}
