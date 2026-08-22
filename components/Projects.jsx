"use client";

import { useState } from "react";

const projects = [
  {
    number: "01",
    title: "KOCO",
    category: "Coffee Shop Experience",
    description:
      "A modern coffee shop website focused on visual storytelling, product presentation and a warm digital experience.",
    image: "/koco.jpg",
    type: "TEAM PROJECT",
    role: "UI/UX + FRONT-END",
    technologies: ["React", "Next.js", "Tailwind"],
    link: "https://coffeeshop-menu.vercel.app/",
  },
  {
    number: "02",
    title: "DEFIA",
    category: "Digital Experience",
    description:
      "A collaborative digital experience focused on modern interface design and a clean responsive implementation.",
    image: "/Defiaa.jpg",
    type: "TEAM PROJECT",
    role: "UI/UX + FRONT-END",
    technologies: ["React", "Next.js", "Tailwind"],
    link: "https://defia-d4k8.vercel.app/",
  },
  {
    number: "03",
    title: "BPMS",
    category: "Enterprise Platform",
    description:
      "An enterprise SaaS experience designed to bring workflows, organization and business processes into one digital environment.",
    image: "/projects/bpms.jpg",
    type: "SOLO PROJECT",
    role: "UI/UX + FRONT-END",
    technologies: ["Next.js", "React", "Tailwind"],
    link: "https://bpms-3665.onrender.com/",
  },
  {
    number: "04",
    title: "PSYCHOLOGY",
    category: "Professional Website",
    description:
      "A calm and modern professional website designed around trust, clarity and a thoughtful digital experience.",
    image: "/projects/psychology.jpg",
    type: "SOLO PROJECT",
    role: "UI/UX + FRONT-END",
    technologies: ["Next.js", "React", "Tailwind"],
    link: "https://psychology-am82.onrender.com/",
  },
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#080808] px-6 pb-32 pt-36 md:px-10 md:pb-40 md:pt-44 lg:px-14"
    >
      {/* Ambient Background Glow */}
      <div className="pointer-events-none absolute left-[-220px] top-[15%] h-[450px] w-[450px] rounded-full bg-[#8A3040]/[0.07] blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-[1180px]">
        {/* HEADER */}
        <div className="mb-20">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#8A3040]" />

            <span className="text-[10px] uppercase tracking-[0.3em] text-[#85827D]">
              Selected Works
            </span>
          </div>

          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h2 className="text-4xl font-light tracking-[-0.04em] text-[#F1EEE8] md:text-6xl">
                Things I&apos;ve built.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#85827D]">
                A selection of websites and digital experiences created through
                design, development and collaboration.
              </p>
            </div>

            <span className="text-[10px] tracking-[0.25em] text-[#4E4C48]">
              04 PROJECTS
            </span>
          </div>
        </div>

        {/* PROJECT LIST */}
        <div className="space-y-10">
          {projects.map((project, index) => {
            const active = activeProject === index;
            const reversed = index % 2 !== 0;

            return (
              <article
                key={project.number}
                onMouseEnter={() => setActiveProject(index)}
                onMouseLeave={() => setActiveProject(null)}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.018] transition-all duration-700 ease-out hover:-translate-y-1 hover:border-[#8A3040]/40 hover:bg-white/[0.028] hover:shadow-[0_30px_100px_rgba(0,0,0,0.45)]"
              >
                {/* Card Ambient Glow */}
                <div
                  className={`pointer-events-none absolute -right-32 -top-32 h-64 w-64 rounded-full bg-[#8A3040] blur-[100px] transition-all duration-1000 ${
                    active ? "opacity-[0.16]" : "opacity-0"
                  }`}
                />

                <div
                  className={`relative grid items-center gap-8 p-5 md:grid-cols-2 md:gap-10 md:p-7 lg:p-8 ${
                    reversed
                      ? "md:[&>*:first-child]:order-2"
                      : ""
                  }`}
                >
                  {/* IMAGE */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/image relative block"
                  >
                    <div className="relative overflow-visible">
                      {/* Image Glow */}
                      <div
                        className={`pointer-events-none absolute -bottom-8 left-1/2 h-20 w-[75%] -translate-x-1/2 rounded-full bg-[#8A3040] blur-[45px] transition-all duration-700 ${
                          active
                            ? "scale-110 opacity-40"
                            : "scale-90 opacity-0"
                        }`}
                      />

                      {/* Image Frame */}
                      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D0D0F] shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                        <img
                          src={project.image}
                          alt={`${project.title} project preview`}
                          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                        />

                        {/* Image Overlay */}
                        <div
                          className={`absolute inset-0 bg-[#8A3040] mix-blend-multiply transition-opacity duration-700 ${
                            active ? "opacity-[0.10]" : "opacity-0"
                          }`}
                        />

                        {/* Shine */}
                        <div
                          className={`absolute inset-y-0 -left-[120%] w-[70%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/[0.12] to-transparent transition-all duration-[1200ms] ${
                            active ? "left-[160%]" : ""
                          }`}
                        />

                        {/* View Circle */}
                        <div
                          className={`absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-all duration-500 md:h-14 md:w-14 ${
                            active
                              ? "translate-y-0 scale-100 opacity-100"
                              : "translate-y-3 scale-90 opacity-0"
                          }`}
                        >
                          <span className="text-sm">↗</span>
                        </div>
                      </div>
                    </div>
                  </a>

                  {/* CONTENT */}
                  <div className="relative flex flex-col justify-between p-4 md:p-5 lg:p-7">
                    {/* TOP */}
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] tracking-[0.25em] text-[#4E4C48]">
                          {project.number}
                        </span>

                        <span
                          className={`text-[9px] uppercase tracking-[0.2em] transition-colors duration-500 ${
                            active
                              ? "text-[#8A3040]"
                              : "text-[#66635E]"
                          }`}
                        >
                          {project.type}
                        </span>
                      </div>

                      <div className="mt-8">
                        <p className="text-[9px] uppercase tracking-[0.2em] text-[#66635E]">
                          {project.category}
                        </p>

                        <h3 className="mt-3 text-3xl font-light tracking-[-0.04em] text-[#F1EEE8] transition-transform duration-700 group-hover:translate-x-1 md:text-4xl">
                          {project.title}
                        </h3>

                        <p className="mt-5 max-w-md text-sm leading-7 text-[#85827D]">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    {/* BOTTOM */}
                    <div className="mt-8">
                      {/* ROLE */}
                      <div className="border-t border-white/[0.07] pt-5">
                        <span className="text-[9px] uppercase tracking-[0.2em] text-[#4E4C48]">
                          My Role
                        </span>

                        <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-[#C7C4BD]">
                          {project.role}
                        </p>
                      </div>

                      {/* TECHNOLOGIES */}
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                          <span
                            key={technology}
                            className={`rounded-full border px-3 py-1.5 text-[8px] uppercase tracking-[0.12em] transition-all duration-500 ${
                              active
                                ? "border-[#8A3040]/40 text-[#A8A5A0]"
                                : "border-white/[0.07] text-[#66635E]"
                            }`}
                          >
                            {technology}
                          </span>
                        ))}
                      </div>

                      {/* VIEW LIVE */}
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/button mt-7 flex w-fit items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-[#C7C4BD]"
                      >
                        <span className="relative">
                          View Live

                          <span
                            className={`absolute -bottom-1 left-0 h-px bg-[#8A3040] transition-all duration-500 ${
                              active ? "w-full" : "w-0"
                            }`}
                          />
                        </span>

                        <span className="transition-transform duration-500 group-hover/button:translate-x-1 group-hover/button:-translate-y-1">
                          ↗
                        </span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* ACTIVE PROGRESS */}
                <div className="absolute bottom-0 left-0 h-[2px] w-full overflow-hidden bg-transparent">
                  <div
                    className={`h-full bg-[#8A3040] transition-all duration-1000 ${
                      active ? "w-full" : "w-0"
                    }`}
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* FOOTER LINE */}
        <div className="mt-20 flex items-center gap-5">
          <span className="h-px flex-1 bg-white/[0.07]" />

          <span className="text-[9px] uppercase tracking-[0.25em] text-[#4E4C48]">
            Design × Code
          </span>

          <span className="h-px flex-1 bg-white/[0.07]" />
        </div>
      </div>
    </section>
  );
}