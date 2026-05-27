import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { Bell, FileText, Calendar, ArrowRight, Download, Megaphone } from "lucide-react";

export default function AnnouncementSection() {
  const { announcements, t } = useLanguage();

  // Helper for category colors
  const getCategoryStyles = (category) => {
    const cat = category.toLowerCase();
    if (cat.includes("session") || cat.includes("സമ്മേളന")) {
      return "bg-red-500/10 text-red-600 border-red-500/20";
    }
    if (cat.includes("circular") || cat.includes("സർക്കുലർ")) {
      return "bg-blue-500/10 text-blue-600 border-blue-500/20";
    }
    if (cat.includes("tender") || cat.includes("ടെൻഡർ")) {
      return "bg-amber-500/10 text-amber-600 border-amber-500/20";
    }
    if (cat.includes("press") || cat.includes("പത്രക്കുറിപ്പ്")) {
      return "bg-purple-500/10 text-purple-600 border-purple-500/20";
    }
    return "bg-slate-500/10 text-slate-600 border-slate-500/20";
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="text-left">
            <span className="text-xs font-bold tracking-widest text-[#C8A951] uppercase block mb-3">
              {t("Media & Updates")}
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#002147] tracking-tight">
              {t("News & Announcements")}
            </h2>
            <div className="h-1 bg-[#C8A951] w-20 mt-4 rounded-full" />
          </div>
          <Link
            to="/sessions"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#002147] hover:text-[#C8A951] transition-colors group"
          >
            <span>{t("View All Press Releases")}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Announcements Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Important Broadcast Highlight - Column 1 */}
          <div className="lg:col-span-1 bg-gradient-to-br from-[#002147] to-[#0b2746] rounded-3xl p-8 text-white border border-[#C8A951]/20 shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-[-20%] right-[-20%] w-[60%] aspect-square rounded-full bg-[#C8A951]/5 blur-3xl pointer-events-none" />
            
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2.5 bg-[#C8A951] text-[#002147] rounded-xl">
                  <Megaphone className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold tracking-widest uppercase text-[#C8A951]">
                  {t("Important Update")}
                </span>
              </div>
              
              <h3 className="font-display text-xl font-bold tracking-wide text-white mb-4 leading-snug">
                {t("Upcoming Niyamasabha Session Details Released")}
              </h3>
              
              <p className="text-sm text-slate-300 font-light leading-relaxed mb-6">
                {t("The 11th Session of the 15th Assembly begins on June 15, 2026. Important bills including the comprehensive Public Health Amendment are scheduled for deliberation.")}
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 mt-6 flex flex-col gap-3">
              <Link
                to="/sessions"
                className="w-full text-center py-3 rounded-xl bg-[#C8A951] text-[#002147] text-xs font-bold uppercase tracking-wider hover:bg-[#e6c975] transition-colors block"
              >
                {t("View Session Agenda")}
              </Link>
              <a
                href="#download-calendar"
                className="w-full text-center py-3 rounded-xl bg-white/5 text-white border border-white/10 text-xs font-bold uppercase tracking-wider hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <Download className="h-4 w-4 text-[#C8A951]" />
                <span>{t("Calendar PDF")}</span>
              </a>
            </div>
          </div>

          {/* Announcement Feed List - Column 2 & 3 */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-2 space-y-6"
          >
            {announcements.map((ann) => (
              <motion.div
                key={ann.id}
                variants={itemVariants}
                className={`p-6 rounded-2xl border bg-white shadow-sm hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row gap-4 items-start ${
                  ann.important ? "border-[#C8A951]/40 bg-[#C8A951]/5" : "border-slate-100"
                }`}
              >
                {/* Date Side column */}
                <div className="sm:w-36 shrink-0 flex items-center gap-1.5 text-xs font-bold text-slate-400">
                  <Calendar className="h-4 w-4 text-[#C8A951]" />
                  <span>{ann.date}</span>
                </div>

                {/* Main Content */}
                <div className="grow space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border tracking-wider ${getCategoryStyles(ann.category)}`}>
                      {ann.category}
                    </span>
                    {ann.important && (
                      <span className="bg-red-500/10 text-red-600 px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider border border-red-500/20">
                        {t("Critical")}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-base font-bold text-[#002147] hover:text-[#C8A951] transition-colors leading-snug">
                    {ann.title}
                  </h3>

                  <p className="text-xs text-slate-500 font-light leading-relaxed">
                    {ann.summary}
                  </p>
                </div>

                {/* Action Link Icon */}
                <div className="sm:self-center shrink-0">
                  <a
                    href="#download-doc"
                    className="p-2 bg-slate-50 hover:bg-[#C8A951]/10 text-slate-400 hover:text-[#002147] rounded-xl transition-all block border border-slate-100"
                    title={t("Download Official Document")}
                  >
                    <Download className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
