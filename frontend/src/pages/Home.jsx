import React from "react";
import { motion } from "framer-motion";
import HeroSection from "../components/home/HeroSection";
import StatisticsSection from "../components/home/StatisticsSection";
import CMHighlight from "../components/home/CMHighlight";
import AnnouncementSection from "../components/home/AnnouncementSection";
import { Landmark, Users, Briefcase, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function Home() {
  const { t } = useLanguage();

  const pageVariants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
    exit: { opacity: 0, y: -15, transition: { duration: 0.3 } }
  };

  const portalShortcuts = [
    { title: t("Cabinet Council"), description: t("Council of Ministers and portfolios"), path: "/ministers", icon: <Users className="h-6 w-6 text-[#C8A951]" /> },
    { title: t("Find Your MLA"), description: t("Search assembly members by constituency"), path: "/mlas", icon: <Landmark className="h-6 w-6 text-[#C8A951]" /> },
    { title: t("Departments"), description: t("Explore state administrative sectors"), path: "/departments", icon: <Briefcase className="h-6 w-6 text-[#C8A951]" /> },
    { title: t("Sessions & Bills"), description: t("Assembly schedules and bill reports"), path: "/sessions", icon: <FileText className="h-6 w-6 text-[#C8A951]" /> }
  ];

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full"
    >
      {/* Cinematic Hero */}
      <HeroSection />

      {/* Quick Navigation Panel */}
      <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {portalShortcuts.map((item, idx) => (
            <Link
              key={idx}
              to={item.path}
              className="p-5 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all duration-300 flex items-start gap-4 group"
            >
              <div className="p-3 bg-[#002147]/5 rounded-xl group-hover:bg-[#C8A951]/10 transition-colors shrink-0">
                {item.icon}
              </div>
              <div>
                <h4 className="font-display text-[#002147] font-bold text-sm tracking-wide group-hover:text-[#C8A951] transition-colors leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-400 font-light mt-1 leading-normal">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Assembly Statistics */}
      <StatisticsSection />

      {/* Chief Minister & Speaker Highlights */}
      <CMHighlight />

      {/* Announcements Section */}
      <AnnouncementSection />
    </motion.div>
  );
}
