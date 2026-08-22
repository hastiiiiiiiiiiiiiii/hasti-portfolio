"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navigation = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  const socials = [
    { label: "GitHub", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Behance", href: "#" },
    { label: "Instagram", href: "#" },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#080808] text-[#F1EEE8]">
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">
        {/* Main Glow */}
        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[500px]
            w-[500px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[#8A3040]/[0.045]
            blur-[150px]
          "
        />

        {/* Grid */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.02]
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

        {/* Decorative Lines */}
        <div className="absolute left-0 top-[35%] h-px w-[30%] bg-gradient-to-r from-transparent via-[#8A3040]/20 to-transparent" />

        <div className="absolute right-0 top-[65%] h-px w-[30%] bg-gradient-to-l from-transparent via-[#8A3040]/20 to-transparent" />
      </div>

      {/* =====================================================
          MAIN
      ===================================================== */}

      <div className="relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        {/* =================================================
            CTA
        ================================================= */}

        <div className="border-b border-white/[0.07] py-24 sm:py-28 lg:py-32">
          <div className="flex flex-col items-start justify-between gap-12 lg:flex-row lg:items-end">
            <div className="max-w-[850px]">
              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8A3040]" />

                <span className="text-[8px] uppercase tracking-[0.4em] text-[#55514D]">
                  Let's Work Together
                </span>
              </div>

              <h2
                className="
                  mt-6
                  text-5xl
                  font-light
                  leading-[0.95]
                  tracking-[-0.07em]
                  text-[#F1EEE8]
                  sm:text-6xl
                  md:text-7xl
                  lg:text-8xl
                "
              >
                Have an idea?
                <br />
                <span className="text-[#8A3040]">Let's build it.</span>
              </h2>

              <p className="mt-8 max-w-[560px] text-sm leading-7 text-[#77736D] sm:text-base">
                From thoughtful interfaces to purposeful front-end
                experiences, let's turn your idea into something meaningful.
              </p>
            </div>

            {/* Contact Button */}
            <a
              href="#contact"
              className="
                group
                flex
                shrink-0
                items-center
                gap-5
                rounded-full
                border
                border-white/[0.12]
                bg-white/[0.02]
                px-7
                py-4
                text-[9px]
                uppercase
                tracking-[0.25em]
                text-[#C7C4BD]
                backdrop-blur-sm
                transition-all
                duration-500
                hover:-translate-y-1
                hover:border-[#8A3040]/50
                hover:bg-[#8A3040]/10
                hover:text-[#F1EEE8]
                hover:shadow-[0_15px_50px_rgba(138,48,64,0.15)]
              "
            >
              <span>Start a Conversation</span>

              <span
                className="
                  text-[#8A3040]
                  transition-transform
                  duration-500
                  group-hover:translate-x-1
                "
              >
                →
              </span>
            </a>
          </div>
        </div>

        {/* =================================================
            FOOTER GRID
        ================================================= */}

        <div className="grid gap-14 py-16 md:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] lg:py-20">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-4">
              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#8A3040]/40
                  bg-[#8A3040]/10
                  text-xs
                  tracking-[0.15em]
                  text-[#8A3040]
                "
              >
                HH
              </div>

              <div>
                <p className="text-sm tracking-[-0.02em] text-[#D0CCC5]">
                  Hasti Hariri
                </p>

                <p className="mt-1 text-[7px] uppercase tracking-[0.3em] text-[#55514D]">
                  Designer × Developer
                </p>
              </div>
            </div>

            <p className="mt-7 max-w-[320px] text-sm leading-7 text-[#68645F]">
              Creating digital experiences where design meets clean and
              purposeful code.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-px w-8 bg-[#8A3040]" />

              <span className="text-[7px] uppercase tracking-[0.35em] text-[#45413E]">
                HH / 2026
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <span className="text-[8px] uppercase tracking-[0.4em] text-[#55514D]">
              Navigation
            </span>

            <nav className="mt-6 flex flex-col items-start gap-4">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="
                    group
                    flex
                    items-center
                    gap-3
                    text-[9px]
                    uppercase
                    tracking-[0.2em]
                    text-[#68645F]
                    transition-colors
                    duration-300
                    hover:text-[#C7C4BD]
                  "
                >
                  <span
                    className="
                      h-px
                      w-0
                      bg-[#8A3040]
                      transition-all
                      duration-300
                      group-hover:w-4
                    "
                  />

                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <span className="text-[8px] uppercase tracking-[0.4em] text-[#55514D]">
              Connect
            </span>

            <div className="mt-6 flex flex-col items-start gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    group
                    flex
                    items-center
                    gap-3
                    text-[9px]
                    uppercase
                    tracking-[0.2em]
                    text-[#68645F]
                    transition-colors
                    duration-300
                    hover:text-[#C7C4BD]
                  "
                >
                  <span className="text-[#8A3040] transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>

                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div>
            <span className="text-[8px] uppercase tracking-[0.4em] text-[#55514D]">
              Availability
            </span>

            <div className="mt-6">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2 w-2">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-[#8A3040]/40" />

                  <span className="relative h-2 w-2 rounded-full bg-[#8A3040]" />
                </span>

                <span className="text-[9px] uppercase tracking-[0.2em] text-[#85827D]">
                  Available for work
                </span>
              </div>

              <p className="mt-5 max-w-[220px] text-xs leading-6 text-[#55514D]">
                Open to selected freelance projects, collaborations and
                creative digital work.
              </p>
            </div>
          </div>
        </div>

        {/* =================================================
            BOTTOM BAR
        ================================================= */}

        <div className="border-t border-white/[0.07] py-6">
          <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
            <p className="text-[7px] uppercase tracking-[0.25em] text-[#45413E]">
              © {currentYear} Hasti Hariri. All rights reserved.
            </p>

            <div className="flex items-center gap-6">
              <span className="text-[7px] uppercase tracking-[0.25em] text-[#45413E]">
                UI / UX
              </span>

              <span className="h-1 w-1 rounded-full bg-[#8A3040]" />

              <span className="text-[7px] uppercase tracking-[0.25em] text-[#45413E]">
                Front-End
              </span>

              <span className="h-1 w-1 rounded-full bg-[#8A3040]" />

              <span className="text-[7px] uppercase tracking-[0.25em] text-[#45413E]">
                Creative Code
              </span>
            </div>

            {/* Back To Top */}
            <button
              type="button"
              onClick={scrollToTop}
              className="
                group
                flex
                items-center
                gap-3
                text-[7px]
                uppercase
                tracking-[0.25em]
                text-[#55514D]
                transition-colors
                duration-300
                hover:text-[#C7C4BD]
              "
            >
              <span>Back to top</span>

              <span
                className="
                  transition-transform
                  duration-300
                  group-hover:-translate-y-1
                "
              >
                ↑
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================
          DECORATIVE CENTER MARK
      ===================================================== */}

      <div className="pointer-events-none absolute bottom-0 left-1/2 hidden -translate-x-1/2 md:block">
        <div className="h-20 w-px bg-gradient-to-b from-transparent via-[#8A3040]/20 to-transparent" />
      </div>
    </footer>
  );
}