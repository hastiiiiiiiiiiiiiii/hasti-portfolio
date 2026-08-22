"use client";

import { useEffect, useState } from "react";


export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [language, setLanguage] = useState("en");

  const navigation = [
    {
      label: "Work",
      href: "#work",
    },

    {
      label: "About",
      href: "#about",
    },

    {
      label: "Skills",
      href: "#skills",
    },

    {
      label: "Contact",
      href: "#contact",
    },
  ];

  /*
   * ==========================================
   * LOAD SAVED LANGUAGE
   * ==========================================
   */

  useEffect(() => {
    const savedLanguage = localStorage.getItem("site-language");

    if (savedLanguage === "fa") {
      setLanguage("fa");
      document.documentElement.lang = "fa";
      document.documentElement.dir = "rtl";
    } else {
      setLanguage("en");
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
    }
  }, []);

  /*
   * ==========================================
   * LANGUAGE CHANGE
   * ==========================================
   */

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    changeLanguage(newLanguage);
    setMenuOpen(false);
  };

  /*
   * ==========================================
   * CLOSE MENU ON DESKTOP
   * ==========================================
   */

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto flex h-24 max-w-[1400px] items-center justify-between px-6 md:px-10 lg:px-14">

        {/* ======================================
            LOGO
        ======================================= */}

        <a
          href="#"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3"
        >
          {/* Protected from translation */}

          <span className="notranslate text-sm font-medium tracking-[0.2em] text-[#B8A9E8] transition-colors duration-300 group-hover:text-[#F5F2FA]">
            H/H
          </span>

          <span className="notranslate hidden text-xs tracking-[0.18em] text-[#9693A8] sm:block">
            HASTI HARIRI
          </span>
        </a>

        {/* ======================================
            DESKTOP NAVIGATION
        ======================================= */}

        <nav className="hidden items-center gap-10 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative text-xs uppercase tracking-[0.18em] text-[#9693A8] transition-colors duration-300 hover:text-[#F5F2FA]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* ======================================
            RIGHT SIDE
        ======================================= */}

        <div className="flex items-center gap-5">

          {/* Language */}

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => handleLanguageChange("en")}
              className={`text-xs uppercase tracking-[0.15em] transition-colors duration-300 ${
                language === "en"
                  ? "text-[#F5F2FA]"
                  : "text-[#696B7D] hover:text-[#B8A9E8]"
              }`}
            >
              EN
            </button>

            <span className="text-[#3B4263]">
              /
            </span>

            <button
              type="button"
              onClick={() => handleLanguageChange("fa")}
              className={`text-xs uppercase tracking-[0.15em] transition-colors duration-300 ${
                language === "fa"
                  ? "text-[#B8A9E8]"
                  : "text-[#696B7D] hover:text-[#B8A9E8]"
              }`}
            >
              FA
            </button>
          </div>

          {/* ====================================
              MOBILE MENU BUTTON
          ===================================== */}

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center md:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <div className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-px w-full bg-[#F5F2FA] transition-transform duration-300 ${
                  menuOpen
                    ? "translate-y-[4px] rotate-45"
                    : ""
                }`}
              />

              <span
                className={`h-px w-3/4 self-end bg-[#F5F2FA] transition-transform duration-300 ${
                  menuOpen
                    ? "-translate-y-[3px] -rotate-45"
                    : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* ========================================
          MOBILE MENU
      ========================================= */}

      {menuOpen && (
        <div className="border-t border-[#3B4263] bg-[#11162D] md:hidden">
          <nav className="flex flex-col px-6 py-6">

            {navigation.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`py-5 text-sm uppercase tracking-[0.15em] text-[#F5F2FA] ${
                  index !== navigation.length - 1
                    ? "border-b border-[#3B4263]"
                    : ""
                }`}
              >
                {item.label}
              </a>
            ))}

            {/* Mobile Language */}

            <div className="mt-5 flex items-center gap-3 border-t border-[#3B4263] pt-5">
              <button
                type="button"
                onClick={() => handleLanguageChange("en")}
                className={`text-xs uppercase tracking-[0.15em] ${
                  language === "en"
                    ? "text-[#F5F2FA]"
                    : "text-[#696B7D]"
                }`}
              >
                EN
              </button>

              <span className="text-[#3B4263]">
                /
              </span>

              <button
                type="button"
                onClick={() => handleLanguageChange("fa")}
                className={`text-xs uppercase tracking-[0.15em] ${
                  language === "fa"
                    ? "text-[#B8A9E8]"
                    : "text-[#696B7D]"
                }`}
              >
                FA
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}