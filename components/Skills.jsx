"use client";

import { useState } from "react";

/* =========================================================
   SKILLS DATA
========================================================= */

const skillGroups = [
  {
    number: "01",
    category: "DESIGN",
    title: "UI / UX",
    description:
      "Creating clean, intuitive and visually refined interfaces with a strong focus on usability.",
    skills: [
      "UI Design",
      "UX Design",
      "Wireframing",
      "Prototyping",
      "Design Systems",
    ],
  },
  {
    number: "02",
    category: "DEVELOPMENT",
    title: "FRONT-END",
    description:
      "Building responsive interfaces where thoughtful design meets structured and maintainable code.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind",
    ],
  },
  {
    number: "03",
    category: "CREATIVE",
    title: "CREATIVE CODE",
    description:
      "Exploring the space between visual design, interaction and technology to create distinctive experiences.",
    skills: [
      "Creative UI",
      "Interaction",
      "Visual Systems",
      "Responsive Web",
      "Digital Experiences",
    ],
  },
];

/* =========================================================
   TOOLS
========================================================= */

const tools = [
  "FIGMA",
  "HTML",
  "CSS",
  "JAVASCRIPT",
  "REACT",
  "NEXT.JS",
  "TAILWIND",
  "GIT",
  "GITHUB",
];

/* =========================================================
   SKILLS
========================================================= */

export default function Skills() {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#080808] text-[#F1EEE8]"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">
        {/* Main Glow */}

        <div
          className="
            absolute
            left-1/2
            top-[45%]
            h-[600px]
            w-[600px]
            -translate-x-1/2
            rounded-full
            bg-[#8A3040]/[0.045]
            blur-[170px]
          "
        />

        {/* Top Grid */}

        <div
          className="absolute inset-0 opacity-[0.02]"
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
            backgroundSize: "90px 90px",
          }}
        />

        {/* Background Circuit */}

        <SkillsCircuit />
      </div>

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-[1500px]
          px-5
          py-28
          sm:px-8
          sm:py-32
          lg:px-12
          lg:py-40
        "
      >
        {/* ===================================================
            SECTION HEADER
        =================================================== */}

        <div
          className="
            mb-20
            grid
            gap-10
            lg:grid-cols-[0.7fr_1.3fr]
            lg:items-end
          "
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8A3040]" />

              <span
                className="
                  text-[9px]
                  uppercase
                  tracking-[0.4em]
                  text-[#706C67]
                "
              >
                02 / Skills
              </span>
            </div>

            <h2
              className="
                mt-5
                text-5xl
                font-light
                tracking-[-0.07em]
                text-[#F1EEE8]
                sm:text-6xl
                md:text-7xl
              "
            >
              Skills
              <span className="text-[#8A3040]">.</span>
            </h2>
          </div>

          <div className="max-w-[650px] lg:justify-self-end">
            <p
              className="
                text-lg
                font-light
                leading-8
                text-[#A09C96]
                sm:text-xl
              "
            >
              A combination of visual thinking, interface design and
              front-end development used to transform ideas into
              purposeful digital experiences.
            </p>
          </div>
        </div>

        {/* ===================================================
            SKILL CARDS
        =================================================== */}

        <div
          className="
            grid
            gap-px
            overflow-hidden
            rounded-[2rem]
            border
            border-white/[0.07]
            bg-white/[0.07]
            lg:grid-cols-3
          "
        >
          {skillGroups.map((group, index) => (
            <SkillCard
              key={group.number}
              group={group}
              index={index}
              active={activeCard === index}
              onEnter={() => setActiveCard(index)}
              onLeave={() => setActiveCard(null)}
            />
          ))}
        </div>

        {/* ===================================================
            SKILL MATRIX
        =================================================== */}

        <div className="mt-28">
          <div
            className="
              mb-12
              flex
              flex-col
              gap-5
              sm:flex-row
              sm:items-end
              sm:justify-between
            "
          >
            <div>
              <span
                className="
                  text-[8px]
                  uppercase
                  tracking-[0.4em]
                  text-[#55514D]
                "
              >
                03 / Toolkit
              </span>

              <h3
                className="
                  mt-4
                  text-3xl
                  font-light
                  tracking-[-0.05em]
                  text-[#F1EEE8]
                  sm:text-4xl
                "
              >
                Tools I Use
                <span className="text-[#8A3040]">.</span>
              </h3>
            </div>

            <span
              className="
                text-[8px]
                uppercase
                tracking-[0.3em]
                text-[#45413E]
              "
            >
              Design / Code / Digital
            </span>
          </div>

          {/* Tools */}

          <div
            className="
              grid
              grid-cols-2
              border-l
              border-t
              border-white/[0.07]
              sm:grid-cols-3
              md:grid-cols-4
              lg:grid-cols-5
            "
          >
            {tools.map((tool, index) => (
              <div
                key={tool}
                className="
                  group
                  relative
                  flex
                  min-h-[110px]
                  items-center
                  justify-center
                  border-b
                  border-r
                  border-white/[0.07]
                  px-5
                  transition-colors
                  duration-500
                  hover:bg-[#0D090A]
                "
              >
                <span
                  className="
                    absolute
                    left-4
                    top-4
                    text-[7px]
                    tracking-[0.2em]
                    text-[#393633]
                    transition-colors
                    duration-300
                    group-hover:text-[#8A3040]
                  "
                >
                  0{index + 1}
                </span>

                <span
                  className="
                    text-[9px]
                    tracking-[0.25em]
                    text-[#77736D]
                    transition-colors
                    duration-300
                    group-hover:text-[#D0CCC5]
                  "
                >
                  {tool}
                </span>

                <span
                  className="
                    absolute
                    bottom-0
                    left-0
                    h-px
                    w-0
                    bg-[#8A3040]
                    transition-all
                    duration-500
                    group-hover:w-full
                  "
                />
              </div>
            ))}
          </div>
        </div>

        {/* ===================================================
            SKILL STATEMENT
        =================================================== */}

        <div className="mt-32 grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <span
              className="
                text-[8px]
                uppercase
                tracking-[0.4em]
                text-[#55514D]
              "
            >
              04 / Mindset
            </span>

            <h3
              className="
                mt-5
                text-3xl
                font-light
                tracking-[-0.05em]
                text-[#F1EEE8]
                sm:text-4xl
              "
            >
              More Than Tools
              <span className="text-[#8A3040]">.</span>
            </h3>
          </div>

          <div className="relative">
            <div
              className="
                absolute
                left-0
                top-0
                h-full
                w-px
                bg-gradient-to-b
                from-[#8A3040]
                via-white/[0.08]
                to-transparent
              "
            />

            <div className="pl-8 sm:pl-12">
              <p
                className="
                  text-2xl
                  font-light
                  leading-relaxed
                  tracking-[-0.03em]
                  text-[#C7C4BD]
                  sm:text-3xl
                "
              >
                Good digital work is not defined only by the
                technology behind it.
                <span className="text-[#8A3040]">
                  {" "}
                  It is defined by how clearly it communicates.
                </span>
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                {["THINK", "DESIGN", "BUILD", "REFINE"].map(
                  (item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-3"
                    >
                      <span
                        className="
                          flex
                          h-7
                          w-7
                          items-center
                          justify-center
                          rounded-full
                          border
                          border-white/[0.07]
                          text-[7px]
                          text-[#55514D]
                        "
                      >
                        0{index + 1}
                      </span>

                      <span
                        className="
                          text-[8px]
                          uppercase
                          tracking-[0.25em]
                          text-[#77736D]
                        "
                      >
                        {item}
                      </span>

                      {index !== 3 && (
                        <span className="mx-1 text-[#8A3040]">
                          /
                        </span>
                      )}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================
            END
        =================================================== */}

        <div className="mt-28 border-t border-white/[0.07] pt-8">
          <div className="flex items-center justify-between">
            <span
              className="
                text-[7px]
                uppercase
                tracking-[0.35em]
                text-[#45413E]
              "
            >
              Design × Development
            </span>

            <span
              className="
                text-[7px]
                uppercase
                tracking-[0.35em]
                text-[#45413E]
              "
            >
              HH / 2026
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   SKILL CARD
========================================================= */

function SkillCard({
  group,
  index,
  active,
  onEnter,
  onLeave,
}) {
  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={`
        group
        relative
        min-h-[390px]
        bg-[#0A0A0A]
        p-7
        transition-colors
        duration-500
        sm:p-10
        ${active ? "bg-[#0E0A0B]" : ""}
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
            ${active ? "text-[#8A3040]" : "text-[#45413E]"}
          `}
        >
          {group.number}
        </span>

        <span
          className="
            text-xs
            text-[#393633]
            transition-colors
            duration-300
            group-hover:text-[#8A3040]
          "
        >
          ↗
        </span>
      </div>

      {/* Category */}

      <div className="mt-16">
        <span
          className="
            text-[7px]
            uppercase
            tracking-[0.35em]
            text-[#55514D]
          "
        >
          {group.category}
        </span>

        <h3
          className="
            mt-4
            text-2xl
            font-light
            tracking-[-0.04em]
            text-[#D0CCC5]
            sm:text-3xl
          "
        >
          {group.title}
          <span className="text-[#8A3040]">.</span>
        </h3>

        <p
          className="
            mt-5
            max-w-[350px]
            text-sm
            leading-7
            text-[#68645F]
          "
        >
          {group.description}
        </p>
      </div>

      {/* Skills */}

      <div
        className="
          absolute
          bottom-9
          left-7
          right-7
          flex
          flex-wrap
          gap-2
          sm:left-10
          sm:right-10
        "
      >
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="
              rounded-full
              border
              border-white/[0.06]
              px-2.5
              py-1.5
              text-[7px]
              uppercase
              tracking-[0.14em]
              text-[#55514D]
              transition-colors
              duration-300
              group-hover:border-[#8A3040]/30
              group-hover:text-[#77736D]
            "
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Bottom Accent */}

      <div
        className={`
          absolute
          bottom-0
          left-0
          h-px
          bg-[#8A3040]
          transition-all
          duration-500
          ${active ? "w-full" : "w-0"}
        `}
      />
    </div>
  );
}

/* =========================================================
   BACKGROUND CIRCUITS
========================================================= */

function SkillsCircuit() {
  const paths = [
    "M 0 18 L 10 18 L 16 12 L 28 12",
    "M 100 22 L 90 22 L 84 16 L 72 16",
    "M 0 82 L 12 82 L 18 88 L 31 88",
    "M 100 78 L 88 78 L 82 84 L 70 84",

    "M 35 0 L 35 8 L 40 13",
    "M 65 100 L 65 92 L 60 87",

    "M 50 0 L 50 8",
    "M 50 100 L 50 92",
  ];

  const endpoints = [
    [28, 12],
    [72, 16],
    [31, 88],
    [70, 84],
    [40, 13],
    [60, 87],
  ];

  return (
    <svg
      className="
        pointer-events-none
        absolute
        inset-0
        h-full
        w-full
        opacity-70
      "
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {paths.map((path, index) => (
        <path
          key={index}
          d={path}
          fill="none"
          stroke="rgba(138,48,64,0.14)"
          strokeWidth="0.14"
          strokeDasharray="1 2"
        />
      ))}

      {endpoints.map(([x, y], index) => (
        <circle
          key={index}
          cx={x}
          cy={y}
          r="0.55"
          fill="#8A3040"
          opacity="0.45"
        />
      ))}
    </svg>
  );
}