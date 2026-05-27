import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { Quote, UserCheck, MessageSquare, Compass } from "lucide-react";

export default function CMHighlight() {
  const { governmentInfo, t } = useLanguage();
  const { chiefMinister, speaker } = governmentInfo;

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background visual accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-[#C8A951]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#002147]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section title */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-[#C8A951] uppercase block mb-3">
            {t("Leadership")}
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#002147] tracking-tight">
            {t("Leaders of Niyamasabha")}
          </h2>
          <div className="h-1 bg-[#C8A951] w-24 mx-auto mt-4 rounded-full" />
        </div>

        {/* Leaders Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
          
          {/* Chief Minister Card */}
          <div
            className="flex flex-col md:flex-row bg-[#002147] text-white rounded-3xl overflow-hidden shadow-xl border border-[#C8A951]/20 transform transition-transform hover:scale-[1.01] duration-300"
          >
            <div className="md:w-1/2 aspect-[4/5] md:aspect-auto relative bg-slate-900">
              <img
                src={chiefMinister.image}
                alt={chiefMinister.name}
                className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute top-4 left-4 bg-[#C8A951] text-[#002147] px-3 py-1 rounded-full text-[10px] font-extrabold tracking-widest uppercase">
                {t("Chief Minister")}
              </div>
            </div>
            
            <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-between">
              <div>
                <Quote className="h-8 w-8 text-[#C8A951] opacity-60 mb-4" />
                <p className="text-sm italic text-slate-200 leading-relaxed font-light mb-6">
                  "{chiefMinister.quote}"
                </p>
                <h3 className="font-display text-xl font-bold tracking-wide text-white">
                  {chiefMinister.name}
                </h3>
                <p className="text-xs text-[#C8A951] font-semibold uppercase tracking-wider mt-1">
                  {chiefMinister.title}
                </p>
                <p className="text-xs text-slate-400 mt-4 leading-relaxed font-light">
                  {chiefMinister.bio}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 text-xs text-slate-300 space-y-1">
                <div>
                  <span className="font-semibold text-white">{t("Constituency:")} </span>
                  {chiefMinister.constituency}
                </div>
                <div>
                  <span className="font-semibold text-white">{t("Party:")} </span>
                  {t(chiefMinister.party)}
                </div>
              </div>
            </div>
          </div>

          {/* Speaker Card */}
          <div
            className="flex flex-col md:flex-row bg-slate-50 text-slate-800 rounded-3xl overflow-hidden shadow-xl border border-slate-200/60 transform transition-transform hover:scale-[1.01] duration-300"
          >
            <div className="md:w-1/2 aspect-[4/5] md:aspect-auto relative bg-slate-200">
              <img
                src={speaker.image}
                alt={speaker.name}
                className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute top-4 left-4 bg-[#002147] text-white px-3 py-1 rounded-full text-[10px] font-extrabold tracking-widest uppercase">
                {t("Assembly Speaker")}
              </div>
            </div>

            <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-between">
              <div>
                <Quote className="h-8 w-8 text-[#002147]/20 mb-4" />
                <p className="text-sm italic text-slate-600 leading-relaxed font-light mb-6">
                  "{speaker.quote}"
                </p>
                <h3 className="font-display text-xl font-bold tracking-wide text-[#002147]">
                  {speaker.name}
                </h3>
                <p className="text-xs text-[#C8A951] font-bold uppercase tracking-wider mt-1">
                  {speaker.title}
                </p>
                <p className="text-xs text-slate-500 mt-4 leading-relaxed font-light">
                  {speaker.bio}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 text-xs text-slate-500 space-y-1">
                <div>
                  <span className="font-semibold text-[#002147]">{t("Constituency:")} </span>
                  {speaker.constituency}
                </div>
                <div>
                  <span className="font-semibold text-[#002147]">{t("Party:")} </span>
                  {t(speaker.party)}
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
