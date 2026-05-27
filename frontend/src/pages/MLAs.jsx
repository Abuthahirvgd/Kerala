import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import MLACard from "../components/cards/MLACard";
import { Search, SlidersHorizontal, MapPin, Landmark, RefreshCw } from "lucide-react";

export default function MLAs() {
  const { mlas, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("All");
  const [selectedParty, setSelectedParty] = useState("All");

  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.5 } },
    exit: { opacity: 0 }
  };

  // Get filter lists
  const districts = ["All", ...new Set(mlas.map((m) => m.district))].sort();
  const parties = ["All", ...new Set(mlas.map((m) => m.party))].sort();

  // Reset Filters
  const resetFilters = () => {
    setSearchQuery("");
    setSelectedDistrict("All");
    setSelectedParty("All");
  };

  // Filter MLAs
  const filteredMlas = mlas.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.constituency.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDistrict = selectedDistrict === "All" || m.district === selectedDistrict;
    const matchesParty = selectedParty === "All" || m.party === selectedParty;

    return matchesSearch && matchesDistrict && matchesParty;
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
        
        {/* Banner Title */}
        <div className="relative rounded-3xl bg-[#002147] text-white p-8 md:p-12 mb-16 overflow-hidden border border-[#C8A951]/20 shadow-lg">
          <div className="absolute inset-0 bg-radial-gradient from-[#0d3b66]/30 via-transparent to-transparent opacity-60" />
          <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-[#C8A951]/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-[#C8A951] uppercase block mb-3">
              {t("Legislative Representatives")}
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-black tracking-tight uppercase mb-4">
              {t("Members of Legislative Assembly")}
            </h1>
            <p className="text-sm md:text-base text-slate-300 font-light leading-relaxed">
              {t("Explore the profile of elected MLAs representing the 140 constituencies across the 14 districts of Kerala in the 15th Legislative Assembly.")}
            </p>
          </div>
        </div>

        {/* Filter Controls Box */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mb-12 space-y-6">
          <div className="flex flex-col lg:flex-row gap-6 justify-between items-stretch lg:items-center">
            
            {/* Search Bar */}
            <div className="relative grow max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder={t("Search by member name or constituency...")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#C8A951] focus:bg-white transition-all text-slate-800"
              />
            </div>

            {/* Total Results Count & Clear Button */}
            <div className="flex items-center gap-4 justify-between sm:justify-start shrink-0">
              <span className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
                {t("Found")} <span className="font-bold text-[#002147]">{filteredMlas.length}</span> {t("Members")}
              </span>
              <button
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#C8A951] transition-colors"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>{t("Reset Filters")}</span>
              </button>
            </div>
          </div>

          {/* Filter Dropdowns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            {/* District Select */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                <span>{t("Select District")}</span>
              </label>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#C8A951] focus:bg-white transition-all text-slate-700"
              >
                {districts.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist === "All" ? t("All Districts") : dist}
                  </option>
                ))}
              </select>
            </div>

            {/* Party Select */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Landmark className="h-3.5 w-3.5" />
                <span>{t("Select Party")}</span>
              </label>
              <select
                value={selectedParty}
                onChange={(e) => setSelectedParty(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#C8A951] focus:bg-white transition-all text-slate-700"
              >
                {parties.map((pty) => (
                  <option key={pty} value={pty}>
                    {pty === "All" ? t("All Parties") : pty}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* MLAs Grid */}
        {filteredMlas.length > 0 ? (
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.04 } }
            }}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredMlas.map((m) => (
              <MLACard key={m.id} mla={m} />
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl p-8">
            <Landmark className="h-12 w-12 text-[#C8A951] mx-auto mb-4" />
            <h3 className="font-display text-lg font-bold text-[#002147]">{t("No Members Found")}</h3>
            <p className="text-sm text-slate-400 font-light mt-1">
              {t("No MLAs match your current filter settings. Try adjusting or clearing search values.")}
            </p>
          </div>
        )}

      </div>
    </motion.div>
  );
}
