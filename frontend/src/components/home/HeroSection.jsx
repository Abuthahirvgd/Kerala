import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Play, ChevronDown, CheckCircle, Award } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function HeroSection() {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="relative min-h-screen bg-[#00142b] flex items-center justify-center overflow-hidden py-24">
      {/* Cinematic Background Gradients */}
      <div className="absolute inset-0 bg-radial-gradient from-[#0d3b66]/30 via-transparent to-transparent opacity-80" />
      <div className="absolute top-[-10%] right-[-10%] w-[50%] aspect-square rounded-full bg-gradient-to-br from-[#C8A951]/10 to-transparent blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] aspect-square rounded-full bg-gradient-to-tr from-[#002147]/40 to-transparent blur-[120px]" />

      {/* Abstract Design Lines (Subtle Kerala Border Accent) */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#C8A951] to-transparent opacity-60" />

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 flex flex-col items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C8A951] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C8A951]"></span>
            </span>
            <span className="text-[11px] text-[#C8A951] font-bold tracking-widest uppercase">
              {t("Official Legislative Portal")}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight uppercase leading-[1.05]"
          >
            {t("Kerala Legislative")} <br />
            <span className="bg-gradient-to-r from-[#C8A951] via-[#ffd97d] to-[#C8A951] bg-clip-text text-transparent">
              {t("Assembly")}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-base sm:text-lg md:text-xl text-slate-300 font-light leading-relaxed max-w-2xl mx-auto"
          >
            {t("Welcome to Niyamasabha. Shaping the future of Kerala through democratic dialogue, progressive legislation, and inclusive governance.")}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/mlas"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-bold tracking-wider uppercase bg-[#C8A951] text-[#002147] hover:bg-[#e6c975] hover:scale-[1.03] transition-all shadow-lg shadow-[#C8A951]/10 border border-[#C8A951]/20 w-full sm:w-auto justify-center"
            >
              <span>{t("Explore Members")}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/sessions"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-bold tracking-wider uppercase bg-white/5 text-white hover:bg-white/10 hover:scale-[1.03] transition-all border border-white/10 backdrop-blur-md w-full sm:w-auto justify-center"
            >
              <Play className="h-4 w-4 text-[#C8A951] fill-[#C8A951]" />
              <span>{t("Watch Sessions")}</span>
            </Link>
          </motion.div>

          {/* Highlights Banner */}
          <motion.div
            variants={itemVariants}
            className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left max-w-3xl mx-auto"
          >
            {[
              { text: t("140 Elected Members"), desc: t("Representing 14 Districts") },
              { text: t("Progressive Bills"), desc: t("Citizen-centric Legislation") },
              { text: t("Transparent Process"), desc: t("Public Access & Live Debates") }
            ].map((feature, idx) => (
              <div key={idx} className="p-4 bg-white/5 border border-white/10 rounded-xl backdrop-blur-md flex gap-3">
                <CheckCircle className="h-5 w-5 text-[#C8A951] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white text-xs font-bold uppercase tracking-wider">{feature.text}</h4>
                  <p className="text-[11px] text-slate-400 mt-1">{feature.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Anchor Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-60">
        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{t("Scroll Down")}</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4 text-[#C8A951]" />
        </motion.div>
      </div>
    </section>
  );
}
