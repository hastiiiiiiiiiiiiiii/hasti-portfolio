"use client";

import { useState } from "react";

/* =========================================================
   CONTACT DATA
========================================================= */

const contactItems = [
  {
    number: "01",
    label: "EMAIL",
    value: "hello@hastihariri.com",
    href: "mailto:hello@hastihariri.com",
  },
  {
    number: "02",
    label: "INSTAGRAM",
    value: "@hastihariri",
    href: "https://instagram.com/",
  },
  {
    number: "03",
    label: "GITHUB",
    value: "github.com/hastihariri",
    href: "https://github.com/",
  },
];

/* =========================================================
   CONTACT
========================================================= */

export default function Contact() {
  const [focused, setFocused] = useState("");

  return (
    <section
      id="contact"
      className="
        relative
        overflow-hidden
        bg-[#080808]
        text-[#F1EEE8]
      "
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
            top-[35%]
            h-[650px]
            w-[650px]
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
            -left-[250px]
            top-[10%]
            h-[500px]
            w-[500px]
            rounded-full
            bg-[#8A3040]/[0.025]
            blur-[160px]
          "
        />

        {/* Bottom Glow */}

        <div
          className="
            absolute
            -right-[250px]
            bottom-[5%]
            h-[500px]
            w-[500px]
            rounded-full
            bg-[#8A3040]/[0.025]
            blur-[160px]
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

        <ContactNeural />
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
            HEADER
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
                07 / Contact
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
              Let's Talk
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
              Have a project, an idea or simply want to say hello?
              I'd love to hear from you.
            </p>
          </div>
        </div>

        {/* ===================================================
            CONTACT GRID
        =================================================== */}

        <div className="grid gap-px overflow-hidden rounded-[2rem] border border-white/[0.07] bg-white/[0.07] lg:grid-cols-[0.8fr_1.2fr]">
          {/* =================================================
              LEFT INFORMATION
          ================================================= */}

          <div
            className="
              relative
              bg-[#0A0A0A]
              p-8
              sm:p-12
              lg:p-14
            "
          >
            {/* Label */}

            <span
              className="
                text-[8px]
                uppercase
                tracking-[0.35em]
                text-[#55514D]
              "
            >
              Contact Information
            </span>

            {/* Intro */}

            <div className="mt-12">
              <h3
                className="
                  max-w-[420px]
                  text-3xl
                  font-light
                  leading-tight
                  tracking-[-0.05em]
                  text-[#D0CCC5]
                  sm:text-4xl
                "
              >
                Let's create something
                <span className="text-[#8A3040]">
                  {" "}
                  meaningful.
                </span>
              </h3>

              <p
                className="
                  mt-6
                  max-w-[430px]
                  text-sm
                  leading-7
                  text-[#68645F]
                "
              >
                Whether you need a complete website, a refined
                interface or help bringing a digital idea to life,
                feel free to reach out.
              </p>
            </div>

            {/* Contact Items */}

            <div className="mt-14 space-y-0">
              {contactItems.map((item) => (
                <a
                  key={item.number}
                  href={item.href}
                  target={
                    item.href.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="
                    group
                    flex
                    items-center
                    justify-between
                    border-t
                    border-white/[0.07]
                    py-5
                    transition-colors
                    duration-300
                    hover:border-[#8A3040]/30
                  "
                >
                  <div className="flex items-center gap-5">
                    <span
                      className="
                        text-[8px]
                        tracking-[0.25em]
                        text-[#8A3040]
                      "
                    >
                      {item.number}
                    </span>

                    <div>
                      <p
                        className="
                          text-[7px]
                          uppercase
                          tracking-[0.3em]
                          text-[#4E4A46]
                        "
                      >
                        {item.label}
                      </p>

                      <p
                        className="
                          mt-1.5
                          text-xs
                          text-[#77736D]
                          transition-colors
                          duration-300
                          group-hover:text-[#C7C4BD]
                        "
                      >
                        {item.value}
                      </p>
                    </div>
                  </div>

                  <span
                    className="
                      text-sm
                      text-[#393633]
                      transition-all
                      duration-300
                      group-hover:translate-x-1
                      group-hover:text-[#8A3040]
                    "
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>

            {/* Availability */}

            <div
              className="
                mt-10
                flex
                items-center
                gap-3
                border-t
                border-white/[0.07]
                pt-7
              "
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="
                    absolute
                    h-full
                    w-full
                    animate-ping
                    rounded-full
                    bg-[#8A3040]/40
                  "
                />

                <span className="relative h-2 w-2 rounded-full bg-[#8A3040]" />
              </span>

              <span
                className="
                  text-[8px]
                  uppercase
                  tracking-[0.28em]
                  text-[#55514D]
                "
              >
                Available for selected projects
              </span>
            </div>

            {/* Decorative HH */}

            <div
              className="
                absolute
                bottom-8
                right-8
                text-5xl
                font-light
                tracking-[-0.1em]
                text-white/[0.025]
              "
            >
              HH
            </div>
          </div>

          {/* =================================================
              FORM
          ================================================= */}

          <div
            className="
              relative
              bg-[#0B0B0B]
              p-8
              sm:p-12
              lg:p-14
            "
          >
            {/* Form Header */}

            <div className="flex items-start justify-between">
              <div>
                <span
                  className="
                    text-[8px]
                    uppercase
                    tracking-[0.35em]
                    text-[#55514D]
                  "
                >
                  Start a Project
                </span>

                <h3
                  className="
                    mt-4
                    text-2xl
                    font-light
                    tracking-[-0.04em]
                    text-[#D0CCC5]
                  "
                >
                  Tell me about your idea.
                </h3>
              </div>

              <span
                className="
                  text-[7px]
                  uppercase
                  tracking-[0.3em]
                  text-[#393633]
                "
              >
                HH / 2026
              </span>
            </div>

            {/* Form */}

            <form
              className="mt-12 space-y-8"
              onSubmit={(event) => {
                event.preventDefault();
              }}
            >
              {/* Name */}

              <FormField
                label="Your Name"
                name="name"
                type="text"
                placeholder="Enter your name"
                focused={focused === "name"}
                onFocus={() => setFocused("name")}
                onBlur={() => setFocused("")}
              />

              {/* Email */}

              <FormField
                label="Email Address"
                name="email"
                type="email"
                placeholder="you@example.com"
                focused={focused === "email"}
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused("")}
              />

              {/* Project Type */}

              <div>
                <label
                  className="
                    mb-3
                    block
                    text-[8px]
                    uppercase
                    tracking-[0.3em]
                    text-[#55514D]
                  "
                >
                  Project Type
                </label>

                <div className="relative">
                  <select
                    name="project"
                    defaultValue=""
                    className="
                      w-full
                      appearance-none
                      border-b
                      border-white/[0.08]
                      bg-transparent
                      px-0
                      py-3
                      text-sm
                      text-[#C7C4BD]
                      outline-none
                      transition-colors
                      duration-300
                      focus:border-[#8A3040]
                    "
                  >
                    <option
                      value=""
                      disabled
                      className="bg-[#0B0B0B]"
                    >
                      Select a project type
                    </option>

                    <option
                      value="uiux"
                      className="bg-[#0B0B0B]"
                    >
                      UI / UX Design
                    </option>

                    <option
                      value="frontend"
                      className="bg-[#0B0B0B]"
                    >
                      Front-End Development
                    </option>

                    <option
                      value="website"
                      className="bg-[#0B0B0B]"
                    >
                      Website Design & Development
                    </option>

                    <option
                      value="creative"
                      className="bg-[#0B0B0B]"
                    >
                      Creative Digital Experience
                    </option>

                    <option
                      value="other"
                      className="bg-[#0B0B0B]"
                    >
                      Other
                    </option>
                  </select>

                  <span
                    className="
                      pointer-events-none
                      absolute
                      right-1
                      top-1/2
                      -translate-y-1/2
                      text-xs
                      text-[#55514D]
                    "
                  >
                    ↓
                  </span>
                </div>
              </div>

              {/* Message */}

              <div>
                <label
                  className="
                    mb-3
                    block
                    text-[8px]
                    uppercase
                    tracking-[0.3em]
                    text-[#55514D]
                  "
                >
                  Your Message
                </label>

                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell me a little about your project..."
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused("")}
                  className={`
                    w-full
                    resize-none
                    border-b
                    bg-transparent
                    px-0
                    py-3
                    text-sm
                    text-[#C7C4BD]
                    outline-none
                    placeholder:text-[#393633]
                    transition-colors
                    duration-300
                    ${
                      focused === "message"
                        ? "border-[#8A3040]"
                        : "border-white/[0.08]"
                    }
                  `}
                />
              </div>

              {/* Submit */}

              <button
                type="submit"
                className="
                  group
                  mt-3
                  flex
                  w-full
                  items-center
                  justify-between
                  rounded-full
                  border
                  border-white/[0.1]
                  bg-white/[0.02]
                  px-6
                  py-4
                  text-[9px]
                  uppercase
                  tracking-[0.25em]
                  text-[#C7C4BD]
                  transition-all
                  duration-500
                  hover:-translate-y-1
                  hover:border-[#8A3040]/50
                  hover:bg-[#8A3040]/10
                  hover:shadow-[0_10px_40px_rgba(138,48,64,0.12)]
                "
              >
                <span>Send Message</span>

                <span
                  className="
                    text-sm
                    transition-transform
                    duration-500
                    group-hover:translate-x-1
                  "
                >
                  →
                </span>
              </button>

              <p
                className="
                  text-center
                  text-[7px]
                  uppercase
                  tracking-[0.22em]
                  text-[#393633]
                "
              >
                Usually reply within 1–2 business days
              </p>
            </form>
          </div>
        </div>

        {/* ===================================================
            BOTTOM STATEMENT
        =================================================== */}

        <div
          className="
            mt-28
            grid
            gap-8
            border-t
            border-white/[0.07]
            pt-10
            sm:grid-cols-3
          "
        >
          <ContactStat
            number="01"
            title="DESIGN"
            text="Thoughtful visual systems."
          />

          <ContactStat
            number="02"
            title="CODE"
            text="Clean and purposeful development."
          />

          <ContactStat
            number="03"
            title="DETAIL"
            text="Small things that make a difference."
          />
        </div>

        {/* ===================================================
            SIGNATURE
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
            Designed & Developed by
          </span>

          <div
            className="
              mt-5
              text-4xl
              font-light
              tracking-[-0.08em]
              text-[#302D2A]
            "
          >
            Hasti Hariri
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
   FORM FIELD
========================================================= */

function FormField({
  label,
  name,
  type,
  placeholder,
  focused,
  onFocus,
  onBlur,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="
          mb-3
          block
          text-[8px]
          uppercase
          tracking-[0.3em]
          text-[#55514D]
        "
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        onFocus={onFocus}
        onBlur={onBlur}
        className={`
          w-full
          border-b
          bg-transparent
          px-0
          py-3
          text-sm
          text-[#C7C4BD]
          outline-none
          placeholder:text-[#393633]
          transition-colors
          duration-300
          ${
            focused
              ? "border-[#8A3040]"
              : "border-white/[0.08]"
          }
        `}
      />
    </div>
  );
}

/* =========================================================
   CONTACT STAT
========================================================= */

function ContactStat({ number, title, text }) {
  return (
    <div className="flex items-start gap-5">
      <span
        className="
          text-[8px]
          tracking-[0.25em]
          text-[#8A3040]
        "
      >
        {number}
      </span>

      <div>
        <h4
          className="
            text-[9px]
            tracking-[0.25em]
            text-[#C7C4BD]
          "
        >
          {title}
        </h4>

        <p
          className="
            mt-2
            text-xs
            text-[#55514D]
          "
        >
          {text}
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   NEURAL BACKGROUND
========================================================= */

function ContactNeural() {
  const nodes = [
    { x: 6, y: 14 },
    { x: 17, y: 8 },
    { x: 29, y: 17 },

    { x: 71, y: 12 },
    { x: 83, y: 20 },
    { x: 94, y: 9 },

    { x: 5, y: 47 },
    { x: 18, y: 56 },
    { x: 31, y: 48 },

    { x: 70, y: 51 },
    { x: 83, y: 59 },
    { x: 95, y: 48 },

    { x: 7, y: 86 },
    { x: 20, y: 78 },
    { x: 32, y: 89 },

    { x: 69, y: 87 },
    { x: 82, y: 78 },
    { x: 94, y: 90 },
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
            stroke="rgba(138,48,64,0.1)"
            strokeWidth="0.1"
            strokeDasharray="1 2"
          />
        );
      })}

      {nodes.map((node, index) => (
        <circle
          key={index}
          cx={node.x}
          cy={node.y}
          r="0.3"
          fill="#8A3040"
          opacity="0.28"
        />
      ))}
    </svg>
  );
}