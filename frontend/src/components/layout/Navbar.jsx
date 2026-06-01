import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Landmark, Compass, Award } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: t("Home"), path: "/" },
    { name: t("Ministers"), path: "/ministers" },
    { name: t("MLA's"), path: "/mlas" },
    { name: t("Departments"), path: "/departments" },
    { name: t("Sessions & Bills"), path: "/sessions" },
    { name: t("About"), path: "/about" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#002147]/95 backdrop-blur-md border-b border-white/10 shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="p-2.5 bg-gradient-to-br from-[#C8A951] to-[#e6c975] rounded-xl shadow-md transition-transform group-hover:scale-105">
              <Landmark className="h-6 w-6 text-[#002147]" />
            </div>
            <div className="flex flex-col">
              <span className={`font-display text-lg font-bold tracking-wider uppercase leading-none transition-colors duration-300 ${scrolled ? "text-white" : "text-white sm:text-white"}`}>
                {t("Kerala Assembly")}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className="relative px-4 py-2 text-sm font-medium tracking-wide uppercase transition-colors"
                >
                  <span className={isActive ? "text-[#C8A951]" : "text-slate-300 hover:text-white"}>
                    {link.name}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavTab"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#C8A951]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Button & Language Switcher (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/sessions"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase bg-gradient-to-r from-[#C8A951] to-[#b0913b] text-[#002147] hover:scale-105 transition-all shadow-md hover:shadow-[#C8A951]/20 border border-[#C8A951]/30"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
              </span>
              {t("Assembly Live")}
            </Link>

            {/* Language switch button */}
            <div className="relative flex items-center bg-white/5 border border-white/10 rounded-full p-0.5">
              {[
                { code: "en", label: "ENGLISH" },
                { code: "ml", label: "മലയാളം" }
              ].map((lang) => {
                const isActive = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`relative z-10 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase transition-colors duration-350 cursor-pointer ${
                      isActive ? "text-[#002147]" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <span className="relative z-20">{lang.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="activeLanguageDesktop"
                        className="absolute inset-0 bg-[#C8A951] rounded-full z-10"
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-[#C8A951] p-1.5 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#002147] border-b border-white/10 overflow-hidden shadow-2xl"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`block px-4 py-3 rounded-lg text-base font-semibold tracking-wide uppercase transition-colors ${
                      isActive
                        ? "bg-[#C8A951]/10 text-[#C8A951] border-l-4 border-[#C8A951]"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-4 px-4">
                <Link
                  to="/sessions"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-[#C8A951] to-[#b0913b] text-[#002147] text-sm font-bold uppercase tracking-wider shadow-lg"
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600"></span>
                  </span>
                  {t("Watch Assembly Live")}
                </Link>
              </div>

              {/* Mobile Language Selector */}
              <div className="pt-4 px-4 flex justify-between items-center border-t border-white/10 mt-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Language / ഭാഷ:
                </span>
                <div className="relative flex items-center bg-white/5 border border-white/10 rounded-full p-0.5">
                  {[
                    { code: "en", label: "EN" },
                    { code: "ml", label: "മലയാളം" }
                  ].map((lang) => {
                    const isActive = language === lang.code;
                    return (
                      <button
                        key={lang.code}
                        onClick={() => setLanguage(lang.code)}
                        className={`relative z-10 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase transition-colors duration-350 cursor-pointer ${
                          isActive ? "text-[#002147]" : "text-slate-300 hover:text-white"
                        }`}
                      >
                        <span className="relative z-20">{lang.label}</span>
                        {isActive && (
                          <motion.span
                            layoutId="activeLanguageMobile"
                            className="absolute inset-0 bg-[#C8A951] rounded-full z-10"
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
