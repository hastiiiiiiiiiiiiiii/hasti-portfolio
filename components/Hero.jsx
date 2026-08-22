"use client";

import { useEffect, useState } from "react";

const techLabels = [
  { text: "HTML", x: "8%", y: "25%" },
  { text: "CSS", x: "15%", y: "72%" },
  { text: "JAVASCRIPT", x: "78%", y: "18%" },
  { text: "REACT", x: "84%", y: "68%" },
  { text: "NEXT.JS", x: "70%", y: "82%" },
  { text: "FIGMA", x: "24%", y: "17%" },
  { text: "UI / UX", x: "5%", y: "52%" },
  { text: "FRONT-END", x: "86%", y: "42%" },
  { text: "WEB", x: "31%", y: "86%" },
  { text: "AI", x: "62%", y: "10%" },
];

const innerOrbit = [
  "UI / UX",
  "✦",
  "FIGMA",
  "DESIGN",
  "◌",
  "CREATIVE",
];

const middleOrbit = [
  "HTML",
  "CSS",
  "✦",
  "JAVASCRIPT",
  "REACT",
  "◌",
];

const outerOrbit = [
  "NEXT.JS",
  "TAILWIND",
  "↗",
  "FRONT-END",
  "DIGITAL",
  "CODE",
  "✦",
  "HH / 2026",
];

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (event) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;

      setMouse({
        x: x * 2,
        y: y * 2,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const scrollToWork = () => {
    document.getElementById("work")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#080808] text-[#F1EEE8]">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className={`absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8A3040]/[0.07] blur-[170px] transition-all duration-[1200ms] sm:h-[800px] sm:w-[800px] md:h-[1050px] md:w-[1050px] ${
            hovered ? "scale-[1.2]" : "scale-100"
          }`}
        />

        <div className="absolute -left-[250px] -top-[250px] h-[500px] w-[500px] rounded-full bg-[#8A3040]/[0.025] blur-[160px]" />

        <div className="absolute -bottom-[250px] -right-[200px] h-[500px] w-[500px] rounded-full bg-[#8A3040]/[0.025] blur-[160px]" />
      </div>

      {/* Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          transform: `translate3d(${mouse.x * -8}px, ${
            mouse.y * -8
          }px, 0)`,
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

      {/* Neural Network */}
      <NeuralNetwork mouse={mouse} hovered={hovered} />

      {/* Floating Tech Labels */}
      <div className="pointer-events-none absolute inset-0 z-[4] hidden md:block">
        {techLabels.map((item, index) => (
          <div
            key={`${item.text}-${index}`}
            className={`absolute whitespace-nowrap rounded-full border border-white/[0.06] bg-white/[0.015] px-3 py-1.5 text-[7px] uppercase tracking-[0.28em] text-[#55524E] backdrop-blur-sm transition-all duration-700 ${
              hovered
                ? "border-[#8A3040]/30 text-[#8A3040]"
                : ""
            }`}
            style={{
              left: item.x,
              top: item.y,
              transform: `translate3d(
                ${mouse.x * (index % 2 === 0 ? -3 : 3)}px,
                ${mouse.y * (index % 2 === 0 ? -3 : 3)}px,
                0
              )`,
            }}
          >
            {item.text}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-20 sm:px-6">
        <div className="flex w-full max-w-[1600px] flex-col items-center">
          {/* Label */}
          <div
            className={`flex items-center gap-3 transition-all duration-1000 ${
              loaded
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-ping rounded-full bg-[#8A3040]/40" />
              <span className="relative h-2 w-2 rounded-full bg-[#8A3040]" />
            </span>

            <span className="text-[9px] uppercase tracking-[0.35em] text-[#85827D]">
              Digital Portfolio
            </span>
          </div>

          {/* Orbit System */}
          <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="relative mt-2 h-[600px] w-[600px] sm:h-[700px] sm:w-[700px] md:h-[820px] md:w-[820px] lg:h-[940px] lg:w-[940px] xl:h-[1040px] xl:w-[1040px]"
            style={{
              transform: `translate3d(${mouse.x * 6}px, ${
                mouse.y * 6
              }px, 0)`,
              transition:
                "transform 1000ms cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            {/* PCB */}
            <CircuitLines hovered={hovered} />

            {/* Outer Orbit */}
            <Orbit
              radius="49%"
              duration={hovered ? 16 : 34}
              reverse
              items={outerOrbit}
              outer
              hovered={hovered}
            />

            {/* Middle Orbit */}
            <Orbit
              radius="36%"
              duration={hovered ? 12 : 25}
              items={middleOrbit}
              accent
              hovered={hovered}
            />

            {/* Inner Orbit */}
            <Orbit
              radius="24%"
              duration={hovered ? 9 : 19}
              reverse
              items={innerOrbit}
              inner
              hovered={hovered}
            />

            {/* Central Planet */}
            <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 sm:h-[350px] sm:w-[350px] md:h-[410px] md:w-[410px] lg:h-[460px] lg:w-[460px]">
              {/* Glow */}
              <div
                className={`absolute -inset-[100px] rounded-full bg-[#8A3040] blur-[125px] transition-all duration-[1200ms] ${
                  hovered
                    ? "scale-[1.3] opacity-[0.25]"
                    : "scale-100 opacity-[0.09]"
                }`}
              />

              {/* Outer Ring */}
              <div
                className={`absolute inset-0 rounded-full border border-[#8A3040]/35 ${
                  hovered
                    ? "animate-[rotateSlow_13s_linear_infinite]"
                    : "animate-[rotateSlow_35s_linear_infinite]"
                }`}
              />

              {/* Second Ring */}
              <div
                className={`absolute inset-[14px] rounded-full border border-white/[0.055] ${
                  hovered
                    ? "animate-[rotateReverse_17s_linear_infinite]"
                    : "animate-[rotateReverse_42s_linear_infinite]"
                }`}
              />

              {/* Third Ring */}
              <div className="absolute inset-[28px] rounded-full border border-[#8A3040]/10" />

              {/* Planet */}
              <div className="absolute inset-[42px] overflow-hidden rounded-full border border-white/[0.11] bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.16),transparent_13%,rgba(138,48,64,0.22)_38%,rgba(8,8,8,0.98)_73%)] shadow-[inset_-70px_-70px_130px_rgba(0,0,0,0.95),0_0_120px_rgba(138,48,64,0.18)]">
                {/* Reflection */}
                <div className="absolute left-[18%] top-[14%] h-[17%] w-[17%] rounded-full bg-white/[0.08] blur-[16px]" />

                {/* Core */}
                <div
                  className={`absolute left-1/2 top-1/2 h-[35%] w-[35%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8A3040]/20 blur-[40px] transition-all duration-700 ${
                    hovered ? "scale-[1.5]" : "scale-100"
                  }`}
                />

                {/* Decorative Lines */}
                <div className="absolute left-[-30%] top-[44%] h-px w-[160%] rotate-[-18deg] bg-gradient-to-r from-transparent via-[#8A3040]/60 to-transparent" />

                <div className="absolute left-[-30%] top-[58%] h-px w-[160%] rotate-[18deg] bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />

                {/* Personal Information */}
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-8 text-center sm:px-10 md:px-12">
                  <span className="text-[6px] uppercase tracking-[0.28em] text-[#85827D] sm:text-[7px] md:text-[8px] lg:text-[9px]">
                    UI / UX × CODE
                  </span>

                  <h1 className="mt-2 text-[28px] font-light leading-none tracking-[-0.07em] text-[#F1EEE8] sm:mt-3 sm:text-[36px] md:text-[52px] lg:text-[64px] xl:text-[72px]">
                    Hasti
                  </h1>

                  <h2 className="-mt-0.5 text-[23px] font-light leading-none tracking-[-0.06em] text-[#C7C4BD] sm:text-[30px] md:text-[44px] lg:text-[54px] xl:text-[62px]">
                    Hariri
                  </h2>

                  <div className="my-3 h-px w-8 bg-[#8A3040] sm:my-4 sm:w-10 md:my-5 md:w-12" />

                  <p className="text-[6px] uppercase tracking-[0.2em] text-[#85827D] sm:text-[7px] md:text-[8px] lg:text-[9px]">
                    UI/UX Designer
                  </p>

                  <p className="mt-1.5 text-[6px] uppercase tracking-[0.2em] text-[#85827D] sm:mt-2 sm:text-[7px] md:text-[8px] lg:text-[9px]">
                    Front-End Developer
                  </p>

                  <span className="mt-3 text-[5px] uppercase tracking-[0.28em] text-[#4E4C48] sm:mt-4 sm:text-[6px] md:text-[7px]">
                    HH / 2026
                  </span>
                </div>

                {/* Center Node */}
                <div
                  className={`absolute left-1/2 top-1/2 z-30 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8A3040] shadow-[0_0_35px_rgba(138,48,64,0.95)] transition-all duration-500 ${
                    hovered ? "scale-[2.5]" : "scale-100"
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div
            className={`-mt-5 flex flex-col items-center text-center transition-all delay-500 duration-1000 md:-mt-8 ${
              loaded
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            <p className="max-w-[500px] text-sm leading-7 text-[#85827D]">
              Designing digital experiences where visual thinking
              meets clean and purposeful code.
            </p>

            <button
              type="button"
              onClick={scrollToWork}
              className="group mt-6 flex items-center gap-4 rounded-full border border-white/[0.12] bg-white/[0.02] px-7 py-3.5 text-[9px] uppercase tracking-[0.24em] text-[#C7C4BD] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#8A3040]/50 hover:bg-[#8A3040]/10 hover:shadow-[0_10px_40px_rgba(138,48,64,0.15)]"
            >
              <span>Explore My Work</span>

              <span className="transition-transform duration-500 group-hover:translate-y-1">
                ↓
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Side Labels */}
      <div className="absolute left-5 top-1/2 hidden -translate-y-1/2 md:block lg:left-8">
        <span className="text-[8px] uppercase tracking-[0.35em] text-[#4E4C48] [writing-mode:vertical-rl]">
          Design × Development
        </span>
      </div>

      <div className="absolute right-5 top-1/2 hidden -translate-y-1/2 md:block lg:right-8">
        <span className="text-[8px] uppercase tracking-[0.35em] text-[#4E4C48] [writing-mode:vertical-rl]">
          Digital Experiences
        </span>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes orbitClockwise {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }

          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes orbitCounter {
          from {
            transform: translate(-50%, -50%) rotate(360deg);
          }

          to {
            transform: translate(-50%, -50%) rotate(0deg);
          }
        }

        @keyframes counterClockwise {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(-360deg);
          }
        }

        @keyframes counterClockwiseReverse {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @keyframes rotateSlow {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @keyframes rotateReverse {
          from {
            transform: rotate(360deg);
          }

          to {
            transform: rotate(0deg);
          }
        }
      `}</style>
    </section>
  );
}

/* =========================================================
   ORBIT COMPONENT
========================================================= */

function Orbit({
  radius,
  duration,
  reverse = false,
  items,
  accent = false,
  outer = false,
  inner = false,
  hovered = false,
}) {
  const positions = items.map(
    (_, index) => (360 / items.length) * index
  );

  return (
    <div
      className="absolute left-1/2 top-1/2 aspect-square"
      style={{
        width: radius,
        transform: "translate(-50%, -50%)",
        animation: `${
          reverse ? "orbitCounter" : "orbitClockwise"
        } ${duration}s linear infinite`,
      }}
    >
      {/* Ring */}
      <div
        className={`absolute inset-0 rounded-full border transition-all duration-700 ${
          accent
            ? hovered
              ? "border-[#8A3040]/50"
              : "border-[#8A3040]/20"
            : outer
            ? hovered
              ? "border-white/[0.15]"
              : "border-white/[0.06]"
            : "border-white/[0.055]"
        }`}
      />

      {/* Orbit Items */}
      {items.map((item, index) => {
        const angle = positions[index];
        const radians = (angle * Math.PI) / 180;

        const x = 50 + Math.sin(radians) * 50;
        const y = 50 - Math.cos(radians) * 50;

        const isSymbol =
          item === "✦" ||
          item === "◌" ||
          item === "↗";

        return (
          <div
            key={`${item}-${index}`}
            className="absolute"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <div
              style={{
                animation: `${
                  reverse
                    ? "counterClockwiseReverse"
                    : "counterClockwise"
                } ${duration}s linear infinite`,
              }}
            >
              <span
                className={`block whitespace-nowrap uppercase transition-all duration-500 ${
                  isSymbol
                    ? "text-[14px] text-[#8A3040] sm:text-[16px]"
                    : outer
                    ? "text-[7px] tracking-[0.25em] text-[#66635E] sm:text-[8px]"
                    : inner
                    ? "text-[8px] tracking-[0.25em] text-[#85827D] sm:text-[9px]"
                    : "text-[8px] tracking-[0.24em] text-[#77736D] sm:text-[9px]"
                } ${
                  hovered && !isSymbol
                    ? "text-[#D0CDC5]"
                    : ""
                }`}
              >
                {item}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================
   NEURAL NETWORK
========================================================= */

function NeuralNetwork({ mouse, hovered }) {
  const nodes = [
    { x: 18, y: 30 },
    { x: 27, y: 19 },
    { x: 38, y: 27 },
    { x: 61, y: 21 },
    { x: 73, y: 32 },
    { x: 82, y: 22 },
    { x: 17, y: 62 },
    { x: 28, y: 76 },
    { x: 39, y: 67 },
    { x: 61, y: 72 },
    { x: 74, y: 63 },
    { x: 84, y: 75 },
  ];

  const connections = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [0, 6],
    [6, 7],
    [7, 8],
    [8, 9],
    [9, 10],
    [10, 11],
    [2, 8],
    [3, 9],
    [4, 10],
    [1, 6],
    [5, 11],
  ];

  return (
    <svg
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
      style={{
        transform: `translate3d(${mouse.x * -4}px, ${
          mouse.y * -4
        }px, 0)`,
        transition:
          "transform 1200ms cubic-bezier(0.16,1,0.3,1)",
      }}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {/* Connections */}
      {connections.map(([from, to]) => {
        const a = nodes[from];
        const b = nodes[to];

        return (
          <line
            key={`${from}-${to}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={
              hovered
                ? "rgba(138,48,64,0.38)"
                : "rgba(255,255,255,0.055)"
            }
            strokeWidth="0.12"
            strokeDasharray="1 1"
          />
        );
      })}

      {/* Nodes */}
      {nodes.map((node, index) => (
        <g key={index}>
          <circle
            cx={node.x}
            cy={node.y}
            r={hovered ? "0.75" : "0.45"}
            fill={hovered ? "#8A3040" : "#403D39"}
          />

          {hovered && (
            <circle
              cx={node.x}
              cy={node.y}
              r="1.8"
              fill="none"
              stroke="rgba(138,48,64,0.25)"
              strokeWidth="0.12"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

/* =========================================================
   PCB CIRCUITS
========================================================= */

function CircuitLines({ hovered }) {
  const circuits = [
    "M 50 50 L 50 9 L 38 9 L 38 4",
    "M 50 50 L 50 91 L 63 91 L 63 96",
    "M 50 50 L 9 50 L 9 39 L 4 39",
    "M 50 50 L 91 50 L 91 62 L 96 62",
    "M 50 50 L 27 27 L 20 27 L 16 23",
    "M 50 50 L 73 27 L 80 27 L 84 23",
    "M 50 50 L 27 73 L 20 73 L 16 77",
    "M 50 50 L 73 73 L 80 73 L 84 77",
  ];

  const endpoints = [
    [38, 4],
    [63, 96],
    [4, 39],
    [96, 62],
    [16, 23],
    [84, 23],
    [16, 77],
    [84, 77],
  ];

  return (
    <svg
      className="pointer-events-none absolute inset-0 z-[3] h-full w-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {/* Circuit Paths */}
      {circuits.map((path, index) => (
        <path
          key={index}
          d={path}
          fill="none"
          stroke={
            hovered
              ? "rgba(138,48,64,0.45)"
              : "rgba(138,48,64,0.13)"
          }
          strokeWidth={hovered ? "0.18" : "0.11"}
          strokeDasharray="1.5 1.5"
        />
      ))}

      {/* Endpoints */}
      {endpoints.map(([x, y], index) => (
        <circle
          key={index}
          cx={x}
          cy={y}
          r={hovered ? "0.65" : "0.35"}
          fill={hovered ? "#8A3040" : "#4B2028"}
        />
      ))}
    </svg>
  );
}