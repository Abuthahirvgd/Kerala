import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import DepartmentCard from "../components/cards/DepartmentCard";
import { Search, Briefcase, RefreshCw } from "lucide-react";

export default function Departments() {
  const { departments, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");

  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.5 } },
    exit: { opacity: 0 }
  };

  const filteredDepts = departments.filter((d) => {
    return (
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.minister.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="bg-[#f8fafc] min-h-screen pt-28 pb-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner */}
        <div className="relative rounded-3xl bg-[#002147] text-white p-8 md:p-12 mb-16 overflow-hidden border border-[#C8A951]/20 shadow-lg">
          <div className="absolute inset-0 bg-radial-gradient from-[#0d3b66]/30 via-transparent to-transparent opacity-60" />
          <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-[#C8A951]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-[#C8A951] uppercase block mb-3">
              {t("Administrative Sectors")}
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-black tracking-tight uppercase mb-4">
              {t("Government Departments")}
            </h1>
            <p className="text-sm md:text-base text-slate-300 font-light leading-relaxed">
              {t("Overview of the administrative departments of the State of Kerala. Discover portfolios, responsibilities, official links, and contact emails for each sector.")}
            </p>
          </div>
        </div>

        {/* Filter bar */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mb-12 flex flex-col sm:flex-row gap-6 justify-between items-center">
          {/* Search box */}
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder={t("Search departments or ministers...")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#C8A951] focus:bg-white transition-all text-slate-800"
            />
          </div>

          <div className="text-xs font-medium text-slate-500 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-150">
            {t("Total Sectors")}: <span className="font-bold text-[#002147]">{filteredDepts.length}</span>
          </div>
        </div>

        {/* Grid listing */}
        {filteredDepts.length > 0 ? (
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
            }}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredDepts.map((d) => (
              <DepartmentCard key={d.id} dept={d} />
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl p-8">
            <Briefcase className="h-12 w-12 text-[#C8A951] mx-auto mb-4" />
            <h3 className="font-display text-lg font-bold text-[#002147]">{t("No Sectors Found")}</h3>
            <p className="text-sm text-slate-400 font-light mt-1">
              {t("Adjust search filters to explore state sectors.")}
            </p>
          </div>
        )}

      </div>
    </motion.div>
  );
}
