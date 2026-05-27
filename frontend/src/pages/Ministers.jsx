import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import MinisterCard from "../components/cards/MinisterCard";
import SectionTitle from "../components/ui/SectionTitle";
import { Search, SlidersHorizontal, Users } from "lucide-react";

export default function Ministers() {
  const { ministers, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedParty, setSelectedParty] = useState("All");

  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.5, staggerChildren: 0.05 } },
    exit: { opacity: 0 }
  };

  // Get unique list of parties for filters
  const parties = ["All", ...new Set(ministers.map((m) => m.party))];

  // Filter logic
  const filteredMinisters = ministers.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.portfolio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.constituency.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesParty = selectedParty === "All" || m.party === selectedParty;

    return matchesSearch && matchesParty;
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
        
        {/* Banner Section */}
        <div className="relative rounded-3xl bg-[#002147] text-white p-8 md:p-12 mb-16 overflow-hidden border border-[#C8A951]/20 shadow-lg">
          <div className="absolute inset-0 bg-radial-gradient from-[#0d3b66]/30 via-transparent to-transparent opacity-60" />
          <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-[#C8A951]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-[#C8A951] uppercase block mb-3">
              {t("Executive Cabinet")}
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-black tracking-tight uppercase mb-4">
              {t("Council of Ministers")}
            </h1>
            <p className="text-sm md:text-base text-slate-300 font-light leading-relaxed">
              {t("The cabinet council of the state of Kerala. Comprising ministers overseeing major governmental departments, administrative developments, and state executive policies.")}
            </p>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mb-12 flex flex-col lg:flex-row gap-6 justify-between items-center">
          
          {/* Search box */}
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder={t("Search by name, portfolio, constituency...")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#C8A951] focus:bg-white transition-all text-slate-800"
            />
          </div>

          {/* Party Quick Buttons */}
          <div className="flex flex-wrap gap-2 w-full lg:w-auto items-center justify-start lg:justify-end">
            <span className="text-xs font-bold text-slate-400 uppercase mr-2 flex items-center gap-1.5">
              <SlidersHorizontal className="h-4.5 w-4.5" />
              <span>{t("Party:")}</span>
            </span>
            {parties.map((party) => (
              <button
                key={party}
                onClick={() => setSelectedParty(party)}
                className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase border transition-all ${
                  selectedParty === party
                    ? "bg-[#C8A951] text-[#002147] border-[#C8A951]"
                    : "bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100 hover:text-slate-800"
                }`}
              >
                {t(party)}
              </button>
            ))}
          </div>
        </div>

        {/* Ministers Grid */}
        {filteredMinisters.length > 0 ? (
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
            }}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredMinisters.map((min) => (
              <MinisterCard key={min.id} minister={min} />
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl p-8">
            <Users className="h-12 w-12 text-[#C8A951] mx-auto mb-4" />
            <h3 className="font-display text-lg font-bold text-[#002147]">{t("No Ministers Found")}</h3>
            <p className="text-sm text-slate-400 font-light mt-1">
              {t("Try adjusting your search criteria or changing filters.")}
            </p>
          </div>
        )}

      </div>
    </motion.div>
  );
}
