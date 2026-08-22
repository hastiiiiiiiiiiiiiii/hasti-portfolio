"use client";

import { useEffect, useState } from "react";

/* =========================================================
   ABOUT DATA
========================================================= */

const skills = [
  {
    number: "01",
    title: "UI / UX DESIGN",
    description:
      "Designing clear, intuitive and visually refined digital interfaces.",
    tags: ["Figma", "Wireframe", "Design System"],
  },
  {
    number: "02",
    title: "FRONT-END",
    description:
      "Turning visual concepts into responsive and purposeful interfaces.",
    tags: ["React", "Next.js", "JavaScript"],
  },
  {
    number: "03",
    title: "CREATIVE CODE",
    description:
      "Combining design thinking with code to create distinctive digital experiences.",
    tags: ["Creative UI", "Interaction", "Web"],
  },
];

const stack = [
  "FIGMA",
  "HTML",
  "CSS",
  "JAVASCRIPT",
  "REACT",
  "NEXT.JS",
  "TAILWIND",
];

/* =========================================================
   ABOUT
========================================================= */

export default function About() {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#080808] text-[#F1EEE8]"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">

        {/* Burgundy Glow */}

        <div
          className="
            absolute
            left-1/2
            top-[35%]
            h-[500px]
            w-[500px]
            -translate-x-1/2
            rounded-full
            bg-[#8A3040]/[0.055]
            blur-[150px]
          "
        />

        {/* Grid */}

        <div
          className="
            absolute
            inset-0
            opacity-[0.025]
          "
          style={{
            backgroundImage: `
              linear-gradient(
                rgba(255,255,255,0.3) 1px,
                transparent 1px
              ),
              linear-gradient(
                90deg,
                rgba(255,255,255,0.3) 1px,
                transparent 1px
              )
            `,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Neural background */}

        <AboutNeural />

      </div>

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div className="relative z-10 mx-auto max-w-[1500px] px-5 py-28 sm:px-8 sm:py-32 lg:px-12 lg:py-40">

        {/* ===================================================
            SECTION HEADER
        =================================================== */}

        <div className="mb-20 grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">

          <div>

            <div className="flex items-center gap-3">

              <span className="h-1.5 w-1.5 rounded-full bg-[#8A3040]" />

              <span className="text-[9px] uppercase tracking-[0.4em] text-[#706C67]">
                01 / About
              </span>

            </div>

            <h2 className="mt-5 text-5xl font-light tracking-[-0.07em] text-[#F1EEE8] sm:text-6xl md:text-7xl">
              About
              <span className="text-[#8A3040]">.</span>
            </h2>

          </div>

          <div className="max-w-[650px] lg:justify-self-end">

            <p className="text-lg font-light leading-8 text-[#A09C96] sm:text-xl">
              A designer and developer focused on creating digital
              experiences where visual thinking meets clean and
              purposeful code.
            </p>

          </div>

        </div>

        {/* ===================================================
            IDENTITY PANEL
        =================================================== */}

        <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.07] bg-white/[0.015]">

          {/* PCB Lines */}

          <IdentityCircuits />

          <div className="relative z-10 grid lg:grid-cols-[0.85fr_1.15fr]">

            {/* =================================================
                LEFT
            ================================================= */}

            <div className="relative border-b border-white/[0.07] p-8 sm:p-12 lg:border-b-0 lg:border-r lg:p-16">

              <span className="text-[8px] uppercase tracking-[0.35em] text-[#55514D]">
                Digital Identity
              </span>

              <div className="mt-10">

                <div className="flex items-center gap-4">

                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#8A3040]/40 bg-[#8A3040]/10 text-xs tracking-widest text-[#8A3040]">
                    HH
                  </div>

                  <div>
                    <p className="text-[9px] uppercase tracking-[0.3em] text-[#706C67]">
                      Portfolio
                    </p>

                    <p className="mt-1 text-sm text-[#C7C4BD]">
                      2026
                    </p>
                  </div>

                </div>

                <h3 className="mt-12 text-4xl font-light tracking-[-0.06em] text-[#F1EEE8] sm:text-5xl">
                  Hasti
                  <br />
                  <span className="text-[#C7C4BD]">
                    Hariri
                  </span>
                </h3>

                <div className="my-8 h-px w-16 bg-[#8A3040]" />

                <div className="space-y-2">

                  <p className="text-[9px] uppercase tracking-[0.3em] text-[#85827D]">
                    UI / UX Designer
                  </p>

                  <p className="text-[9px] uppercase tracking-[0.3em] text-[#85827D]">
                    Front-End Developer
                  </p>

                </div>

              </div>

              {/* Signature */}

              <div className="mt-16 flex items-end justify-between">

                <span className="text-[7px] uppercase tracking-[0.35em] text-[#45413E]">
                  Design × Code
                </span>

                <span className="text-2xl font-light tracking-[-0.08em] text-[#302D2A]">
                  HH
                </span>

              </div>

            </div>

            {/* =================================================
                RIGHT
            ================================================= */}

            <div className="p-8 sm:p-12 lg:p-16">

              <span className="text-[8px] uppercase tracking-[0.35em] text-[#55514D]">
                Who I Am
              </span>

              <h3 className="mt-6 max-w-[650px] text-2xl font-light leading-relaxed tracking-[-0.03em] text-[#D8D4CE] sm:text-3xl">
                I build interfaces that are designed to
                <span className="text-[#8A3040]">
                  {" "}feel
                </span>
                {" "}as good as they function.
              </h3>

              <div className="mt-8 max-w-[600px] space-y-5 text-sm leading-7 text-[#77736D]">

                <p>
                  My approach combines visual design,
                  structured thinking and front-end
                  development to create digital products
                  that feel intentional and easy to use.
                </p>

                <p>
                  From the first wireframe to the final
                  interface, I care about the details that
                  turn a functional website into a memorable
                  digital experience.
                </p>

              </div>

              {/* Mini Stats */}

              <div className="mt-12 grid grid-cols-3 border-y border-white/[0.07]">

                <Stat
                  value="UI/UX"
                  label="FOCUS"
                />

                <Stat
                  value="WEB"
                  label="MEDIUM"
                />

                <Stat
                  value="HH"
                  label="IDENTITY"
                />

              </div>

            </div>

          </div>

        </div>

        {/* ===================================================
            WHAT I DO
        =================================================== */}

        <div className="mt-28">

          <div className="mb-12 flex items-end justify-between">

            <div>

              <span className="text-[8px] uppercase tracking-[0.4em] text-[#55514D]">
                02 / Expertise
              </span>

              <h3 className="mt-4 text-3xl font-light tracking-[-0.05em] text-[#F1EEE8] sm:text-4xl">
                What I Do
                <span className="text-[#8A3040]">
                  .
                </span>
              </h3>

            </div>

            <span className="hidden text-[8px] uppercase tracking-[0.3em] text-[#45413E] sm:block">
              Design / Development
            </span>

          </div>

          {/* Skill Cards */}

          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-3">

            {skills.map((skill, index) => (
              <div
                key={skill.number}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`
                  group
                  relative
                  min-h-[300px]
                  bg-[#0A0A0A]
                  p-7
                  transition-colors
                  duration-500
                  sm:p-9
                  ${
                    hoveredCard === index
                      ? "bg-[#0E0A0B]"
                      : ""
                  }
                `}
              >

                {/* Number */}

                <div className="flex items-start justify-between">

                  <span
                    className={`
                      text-[9px]
                      tracking-[0.3em]
                      transition-colors
                      duration-500
                      ${
                        hoveredCard === index
                          ? "text-[#8A3040]"
                          : "text-[#45413E]"
                      }
                    `}
                  >
                    {skill.number}
                  </span>

                  <span className="text-sm text-[#393633]">
                    ↗
                  </span>

                </div>

                {/* Content */}

                <div className="mt-20">

                  <h4 className="text-sm tracking-[0.18em] text-[#D0CCC5]">
                    {skill.title}
                  </h4>

                  <p className="mt-5 max-w-[300px] text-sm leading-7 text-[#68645F]">
                    {skill.description}
                  </p>

                </div>

                {/* Tags */}

                <div className="absolute bottom-8 left-7 right-7 flex flex-wrap gap-2 sm:left-9 sm:right-9">

                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="
                        rounded-full
                        border
                        border-white/[0.06]
                        px-2.5
                        py-1
                        text-[7px]
                        uppercase
                        tracking-[0.15em]
                        text-[#55514D]
                      "
                    >
                      {tag}
                    </span>
                  ))}

                </div>

                {/* Accent Line */}

                <div
                  className={`
                    absolute
                    bottom-0
                    left-0
                    h-px
                    bg-[#8A3040]
                    transition-all
                    duration-500
                    ${
                      hoveredCard === index
                        ? "w-full"
                        : "w-0"
                    }
                  `}
                />

              </div>
            ))}

          </div>

        </div>

        {/* ===================================================
            DESIGN PHILOSOPHY
        =================================================== */}

        <div className="mt-28 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

          <div>

            <span className="text-[8px] uppercase tracking-[0.4em] text-[#55514D]">
              03 / Philosophy
            </span>

            <h3 className="mt-5 text-3xl font-light tracking-[-0.05em] text-[#F1EEE8] sm:text-4xl">
              My Approach
              <span className="text-[#8A3040]">
                .
              </span>
            </h3>

          </div>

          <div className="relative">

            <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-[#8A3040] via-white/[0.08] to-transparent" />

            <div className="pl-8 sm:pl-12">

              <p className="text-2xl font-light leading-relaxed tracking-[-0.03em] text-[#C7C4BD] sm:text-3xl">
                Good design is not about adding more.
                It is about finding the right balance
                between
                <span className="text-[#8A3040]">
                  {" "}clarity
                </span>
                ,
                <span className="text-[#8A3040]">
                  {" "}function
                </span>
                {" "}and
                <span className="text-[#8A3040]">
                  {" "}character
                </span>
                .
              </p>

              <div className="mt-10 flex flex-wrap gap-3">

                {[
                  "THINK",
                  "DESIGN",
                  "BUILD",
                  "REFINE",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >

                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.07] text-[7px] text-[#55514D]">
                      0{index + 1}
                    </span>

                    <span className="text-[8px] uppercase tracking-[0.25em] text-[#77736D]">
                      {item}
                    </span>

                    {index !== 3 && (
                      <span className="mx-1 text-[#8A3040]">
                        /
                      </span>
                    )}

                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

        {/* ===================================================
            TECH STACK
        =================================================== */}

        <div className="mt-28 border-t border-white/[0.07] pt-10">

          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

            <div>

              <span className="text-[8px] uppercase tracking-[0.4em] text-[#55514D]">
                04 / Toolkit
              </span>

              <p className="mt-3 text-sm text-[#77736D]">
                Tools I use to turn ideas into interfaces.
              </p>

            </div>

            <div className="flex max-w-[700px] flex-wrap gap-2">

              {stack.map((item) => (
                <span
                  key={item}
                  className="
                    rounded-full
                    border
                    border-white/[0.07]
                    bg-white/[0.015]
                    px-4
                    py-2.5
                    text-[8px]
                    uppercase
                    tracking-[0.2em]
                    text-[#77736D]
                    transition-colors
                    duration-300
                    hover:border-[#8A3040]/40
                    hover:text-[#8A3040]
                  "
                >
                  {item}
                </span>
              ))}

            </div>

          </div>

        </div>

        {/* ===================================================
            END SIGNATURE
        =================================================== */}

        <div className="mt-32 flex flex-col items-center text-center">

          <span className="text-[7px] uppercase tracking-[0.45em] text-[#45413E]">
            Designed & Developed by
          </span>

          <div className="mt-5 text-4xl font-light tracking-[-0.08em] text-[#D0CCC5]">
            Hasti Hariri
          </div>

          <div className="mt-4 h-px w-10 bg-[#8A3040]" />

          <span className="mt-4 text-[7px] uppercase tracking-[0.35em] text-[#45413E]">
            HH / 2026
          </span>

        </div>

      </div>
    </section>
  );
}

/* =========================================================
   STAT
========================================================= */

function Stat({ value, label }) {
  return (
    <div className="border-r border-white/[0.07] px-4 py-6 last:border-r-0">

      <p className="text-sm font-light tracking-[0.08em] text-[#C7C4BD]">
        {value}
      </p>

      <p className="mt-2 text-[7px] uppercase tracking-[0.25em] text-[#4E4A46]">
        {label}
      </p>

    </div>
  );
}

/* =========================================================
   NEURAL BACKGROUND
========================================================= */

function AboutNeural() {
  const nodes = [
    { x: 8, y: 18 },
    { x: 18, y: 9 },
    { x: 30, y: 17 },
    { x: 72, y: 13 },
    { x: 84, y: 22 },
    { x: 93, y: 11 },

    { x: 6, y: 72 },
    { x: 18, y: 84 },
    { x: 31, y: 76 },
    { x: 70, y: 81 },
    { x: 83, y: 72 },
    { x: 94, y: 86 },
  ];

  const connections = [
    [0, 1],
    [1, 2],
    [3, 4],
    [4, 5],

    [6, 7],
    [7, 8],
    [9, 10],
    [10, 11],

    [0, 6],
    [2, 8],
    [3, 9],
    [5, 11],
  ];

  return (
    <svg
      className="absolute inset-0 h-full w-full opacity-60"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >

      {/* Connections */}

      {connections.map(([from, to], index) => {
        const a = nodes[from];
        const b = nodes[to];

        return (
          <line
            key={index}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="rgba(138,48,64,0.13)"
            strokeWidth="0.1"
            strokeDasharray="1 2"
          />
        );
      })}

      {/* Nodes */}

      {nodes.map((node, index) => (
        <circle
          key={index}
          cx={node.x}
          cy={node.y}
          r="0.35"
          fill="#8A3040"
          opacity="0.35"
        />
      ))}

    </svg>
  );
}

/* =========================================================
   IDENTITY PCB
========================================================= */

function IdentityCircuits() {
  const paths = [
    "M 0 25 L 12 25 L 17 20 L 30 20",
    "M 100 30 L 88 30 L 82 24 L 72 24",

    "M 0 76 L 12 76 L 18 82 L 31 82",
    "M 100 72 L 90 72 L 84 78 L 72 78",

    "M 42 0 L 42 10 L 47 15",
    "M 62 100 L 62 90 L 57 85",
  ];

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >

      {paths.map((path, index) => (
        <path
          key={index}
          d={path}
          fill="none"
          stroke="rgba(138,48,64,0.18)"
          strokeWidth="0.15"
          strokeDasharray="1 2"
        />
      ))}

      <circle
        cx="30"
        cy="20"
        r="0.7"
        fill="#8A3040"
        opacity="0.6"
      />

      <circle
        cx="72"
        cy="24"
        r="0.7"
        fill="#8A3040"
        opacity="0.6"
      />

      <circle
        cx="31"
        cy="82"
        r="0.7"
        fill="#8A3040"
        opacity="0.6"
      />

      <circle
        cx="72"
        cy="78"
        r="0.7"
        fill="#8A3040"
        opacity="0.6"
      />

    </svg>
  );
}