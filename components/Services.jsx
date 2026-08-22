"use client";

import { useState } from "react";

/* =========================================================
   SERVICES DATA
========================================================= */

const services = [
  {
    number: "01",
    code: "UI / UX",
    title: "UI / UX DESIGN",
    description:
      "Designing clear, intuitive and visually refined interfaces that turn complex ideas into simple digital experiences.",
    tags: ["Research", "Wireframe", "UI Design", "Design System"],
  },
  {
    number: "02",
    code: "FRONT-END",
    title: "FRONT-END DEVELOPMENT",
    description:
      "Building responsive and purposeful interfaces with modern front-end technologies and attention to every detail.",
    tags: ["React", "Next.js", "JavaScript", "Tailwind"],
  },
  {
    number: "03",
    code: "WEB",
    title: "WEBSITE DESIGN & DEVELOPMENT",
    description:
      "Creating complete digital experiences from the first visual concept to a polished, responsive and functional website.",
    tags: ["Landing Page", "Portfolio", "Business", "Responsive"],
  },
  {
    number: "04",
    code: "CREATIVE",
    title: "CREATIVE DIGITAL EXPERIENCES",
    description:
      "Combining visual design, interaction and code to create distinctive digital experiences with their own character.",
    tags: ["Creative UI", "Interaction", "Visual", "Web"],
  },
];

/* =========================================================
   SERVICES
========================================================= */

export default function Services() {
  const [activeService, setActiveService] = useState(null);

  return (
    <section
      id="services"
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
            top-[42%]
            h-[600px]
            w-[600px]
            -translate-x-1/2
            rounded-full
            bg-[#8A3040]/[0.045]
            blur-[170px]
          "
        />

        {/* Top Glow */}

        <div
          className="
            absolute
            -right-[250px]
            top-[10%]
            h-[500px]
            w-[500px]
            rounded-full
            bg-[#8A3040]/[0.025]
            blur-[150px]
          "
        />

        {/* Bottom Glow */}

        <div
          className="
            absolute
            -left-[250px]
            bottom-[5%]
            h-[500px]
            w-[500px]
            rounded-full
            bg-[#8A3040]/[0.025]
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

        {/* Neural Background */}

        <ServicesNeural />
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
          {/* Left */}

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
                05 / Services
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
              What I Build
              <span className="text-[#8A3040]">.</span>
            </h2>
          </div>

          {/* Right */}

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
              From visual concepts to functional interfaces, I create
              digital experiences that balance design, technology and
              usability.
            </p>
          </div>
        </div>

        {/* ===================================================
            SERVICES GRID
        =================================================== */}

        <div
          className="
            overflow-hidden
            rounded-[2rem]
            border
            border-white/[0.07]
            bg-white/[0.045]
          "
        >
          <div className="grid md:grid-cols-2">
            {services.map((service, index) => (
              <ServiceCard
                key={service.number}
                service={service}
                index={index}
                active={activeService === index}
                onEnter={() => setActiveService(index)}
                onLeave={() => setActiveService(null)}
              />
            ))}
          </div>
        </div>

        {/* ===================================================
            PROCESS
        =================================================== */}

        <div className="mt-28">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            {/* Left */}

            <div>
              <span
                className="
                  text-[8px]
                  uppercase
                  tracking-[0.4em]
                  text-[#55514D]
                "
              >
                06 / Process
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
                How I Work
                <span className="text-[#8A3040]">.</span>
              </h3>

              <p
                className="
                  mt-6
                  max-w-[400px]
                  text-sm
                  leading-7
                  text-[#68645F]
                "
              >
                Every project starts with understanding the problem and
                ends with a carefully refined digital experience.
              </p>
            </div>

            {/* Right */}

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
                <ProcessItem
                  number="01"
                  title="DISCOVER"
                  description="Understanding the idea, goals, audience and requirements."
                />

                <ProcessItem
                  number="02"
                  title="DESIGN"
                  description="Turning ideas into structured wireframes and refined visual interfaces."
                />

                <ProcessItem
                  number="03"
                  title="BUILD"
                  description="Transforming the approved design into a responsive and functional experience."
                />

                <ProcessItem
                  number="04"
                  title="REFINE"
                  description="Polishing details, interactions and responsiveness before delivery."
                  last
                />
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================
            CAPABILITIES
        =================================================== */}

        <div
          className="
            mt-28
            border-y
            border-white/[0.07]
            py-10
          "
        >
          <div
            className="
              flex
              flex-col
              gap-8
              md:flex-row
              md:items-center
              md:justify-between
            "
          >
            {/* Label */}

            <div>
              <span
                className="
                  text-[8px]
                  uppercase
                  tracking-[0.4em]
                  text-[#55514D]
                "
              >
                Capabilities
              </span>

              <p
                className="
                  mt-3
                  text-sm
                  text-[#77736D]
                "
              >
                A flexible toolkit for building digital products.
              </p>
            </div>

            {/* Tags */}

            <div
              className="
                flex
                max-w-[750px]
                flex-wrap
                gap-2
              "
            >
              {[
                "UI / UX",
                "WEB DESIGN",
                "FRONT-END",
                "RESPONSIVE",
                "DESIGN SYSTEM",
                "PROTOTYPING",
                "CREATIVE UI",
                "DIGITAL PRODUCTS",
              ].map((item) => (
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
            CTA
        =================================================== */}

        <div
          className="
            relative
            mt-32
            overflow-hidden
            rounded-[2rem]
            border
            border-white/[0.07]
            bg-white/[0.015]
            px-7
            py-16
            text-center
            sm:px-12
            sm:py-20
          "
        >
          {/* CTA Glow */}

          <div
            className="
              pointer-events-none
              absolute
              left-1/2
              top-1/2
              h-[300px]
              w-[300px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-[#8A3040]/[0.07]
              blur-[100px]
            "
          />

          {/* Circuit */}

          <div
            className="
              pointer-events-none
              absolute
              left-0
              top-1/2
              h-px
              w-full
              bg-gradient-to-r
              from-transparent
              via-[#8A3040]/20
              to-transparent
            "
          />

          <div className="relative z-10">
            <span
              className="
                text-[7px]
                uppercase
                tracking-[0.4em]
                text-[#55514D]
              "
            >
              Have an idea in mind?
            </span>

            <h3
              className="
                mt-5
                text-3xl
                font-light
                tracking-[-0.06em]
                text-[#D0CCC5]
                sm:text-4xl
                md:text-5xl
              "
            >
              Let's build something
              <span className="text-[#8A3040]"> meaningful.</span>
            </h3>

            <button
              type="button"
              onClick={() => {
                document
                  .getElementById("contact")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  });
              }}
              className="
                group
                mt-8
                inline-flex
                items-center
                gap-4
                rounded-full
                border
                border-white/[0.12]
                bg-white/[0.02]
                px-7
                py-3.5
                text-[9px]
                uppercase
                tracking-[0.24em]
                text-[#C7C4BD]
                backdrop-blur-sm
                transition-all
                duration-500
                hover:-translate-y-1
                hover:border-[#8A3040]/50
                hover:bg-[#8A3040]/10
                hover:shadow-[0_10px_40px_rgba(138,48,64,0.15)]
              "
            >
              <span>Start a Conversation</span>

              <span
                className="
                  transition-transform
                  duration-500
                  group-hover:translate-x-1
                "
              >
                →
              </span>
            </button>
          </div>
        </div>

        {/* ===================================================
            END SIGNATURE
        =================================================== */}

        <div className="mt-28 flex flex-col items-center text-center">
          <span
            className="
              text-[7px]
              uppercase
              tracking-[0.45em]
              text-[#45413E]
            "
          >
            Design × Development
          </span>

          <div
            className="
              mt-5
              text-3xl
              font-light
              tracking-[-0.08em]
              text-[#302D2A]
            "
          >
            HH
          </div>

          <div className="mt-4 h-px w-10 bg-[#8A3040]" />

          <span
            className="
              mt-4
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
    </section>
  );
}

/* =========================================================
   SERVICE CARD
========================================================= */

function ServiceCard({
  service,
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
        min-h-[360px]
        border-b
        border-white/[0.07]
        bg-[#0A0A0A]
        p-7
        transition-colors
        duration-500
        sm:p-10
        md:min-h-[390px]
        md:p-12
        ${index % 2 === 0 ? "md:border-r" : ""}
        ${active ? "bg-[#0E0A0B]" : ""}
      `}
    >
      {/* Number + Code */}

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
          {service.number}
        </span>

        <span
          className={`
            text-[8px]
            uppercase
            tracking-[0.25em]
            transition-colors
            duration-500
            ${active ? "text-[#8A3040]" : "text-[#393633]"}
          `}
        >
          {service.code}
        </span>
      </div>

      {/* Main Content */}

      <div className="mt-20">
        <h4
          className="
            text-sm
            tracking-[0.18em]
            text-[#D0CCC5]
            sm:text-base
          "
        >
          {service.title}
        </h4>

        <p
          className="
            mt-5
            max-w-[470px]
            text-sm
            leading-7
            text-[#68645F]
          "
        >
          {service.description}
        </p>
      </div>

      {/* Tags */}

      <div className="absolute bottom-9 left-7 right-7 flex flex-wrap gap-2 sm:left-10 sm:right-10 md:left-12 md:right-12">
        {service.tags.map((tag) => (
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

      {/* Arrow */}

      <div
        className={`
          absolute
          bottom-9
          right-7
          text-sm
          transition-all
          duration-500
          sm:right-10
          md:right-12
          ${
            active
              ? "translate-x-1 text-[#8A3040]"
              : "text-[#393633]"
          }
        `}
      >
        ↗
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
          ${active ? "w-full" : "w-0"}
        `}
      />

      {/* Corner Node */}

      <div
        className={`
          absolute
          right-0
          top-0
          h-2
          w-2
          rounded-full
          bg-[#8A3040]
          transition-all
          duration-500
          ${
            active
              ? "scale-100 opacity-100"
              : "scale-0 opacity-0"
          }
        `}
      />
    </div>
  );
}

/* =========================================================
   PROCESS ITEM
========================================================= */

function ProcessItem({
  number,
  title,
  description,
  last = false,
}) {
  return (
    <div
      className={`
        relative
        pb-10
        ${last ? "pb-0" : ""}
      `}
    >
      {/* Node */}

      <div
        className="
          absolute
          -left-[33px]
          top-0
          flex
          h-4
          w-4
          items-center
          justify-center
          rounded-full
          border
          border-[#8A3040]/30
          bg-[#080808]
        "
      >
        <span className="h-1 w-1 rounded-full bg-[#8A3040]" />
      </div>

      {/* Content */}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-8">
        <span
          className="
            text-[8px]
            tracking-[0.25em]
            text-[#8A3040]
            sm:w-8
          "
        >
          {number}
        </span>

        <div>
          <h4
            className="
              text-[10px]
              tracking-[0.25em]
              text-[#C7C4BD]
            "
          >
            {title}
          </h4>

          <p
            className="
              mt-3
              max-w-[500px]
              text-sm
              leading-7
              text-[#68645F]
            "
          >
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   NEURAL BACKGROUND
========================================================= */

function ServicesNeural() {
  const nodes = [
    { x: 7, y: 15 },
    { x: 18, y: 8 },
    { x: 30, y: 17 },
    { x: 70, y: 12 },
    { x: 83, y: 20 },
    { x: 94, y: 9 },

    { x: 5, y: 48 },
    { x: 17, y: 57 },
    { x: 31, y: 50 },

    { x: 70, y: 52 },
    { x: 84, y: 59 },
    { x: 95, y: 49 },

    { x: 8, y: 88 },
    { x: 20, y: 78 },
    { x: 31, y: 90 },

    { x: 69, y: 87 },
    { x: 82, y: 78 },
    { x: 94, y: 91 },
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

    [12, 13],
    [13, 14],

    [15, 16],
    [16, 17],

    [0, 6],
    [2, 8],
    [3, 9],
    [5, 11],

    [6, 12],
    [8, 14],
    [9, 15],
    [11, 17],
  ];

  return (
    <svg
      className="
        absolute
        inset-0
        h-full
        w-full
        opacity-60
      "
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
            stroke="rgba(138,48,64,0.11)"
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
          r="0.32"
          fill="#8A3040"
          opacity="0.3"
        />
      ))}
    </svg>
  );
}