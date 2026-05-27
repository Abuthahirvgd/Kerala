import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { Landmark, Compass, Award, Calendar, ShieldAlert, History } from "lucide-react";

export default function About() {
  const { t } = useLanguage();

  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.5 } },
    exit: { opacity: 0 }
  };

  const timelineEvents = [
    { year: "1888", title: t("Travancore Legislative Council"), description: t("The first legislative council in a native state of India was established by the Maharaja of Travancore, marking the birth of institutional democracy in the region.") },
    { year: "1949", title: t("Travancore-Cochin Integration"), description: t("Following independence, the states of Travancore and Cochin merged, leading to the creation of a unified legislative body.") },
    { year: "1956", title: t("Formation of Kerala State"), description: t("The state of Kerala was officially carved out under the States Reorganisation Act, combining Malabar, Cochin, and Travancore.") },
    { year: "1957", title: t("First Kerala Assembly Elections"), description: t("The first general elections to the Kerala Legislative Assembly were held, resulting in the formation of the first cabinet led by Shri. E. M. S. Namboodiripad.") },
    { year: "1998", title: t("Inauguration of New Niyamasabha Complex"), description: t("The Hon'ble President of India inaugurated the majestic Niyamasabha Complex at Palayam, Thiruvananthapuram, housing the assembly in a state-of-the-art building.") }
  ];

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
              {t("Institutional Heritage")}
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-black tracking-tight uppercase mb-4">
              {t("About Niyamasabha")}
            </h1>
            <p className="text-sm md:text-base text-slate-300 font-light leading-relaxed">
              {t("Discover the history, architecture, and democratic structure of the Kerala Legislative Assembly, which has been at the forefront of social reform and policy innovation in India.")}
            </p>
          </div>
        </div>

        {/* Assembly Structure Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C8A951]">
              <Landmark className="h-4 w-4" />
              <span>{t("Assembly Structure")}</span>
            </div>
            
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-[#002147] uppercase tracking-wide">
              {t("The Democratic Architecture")}
            </h2>
            
            <p className="text-sm text-slate-500 font-light leading-relaxed">
              {t("The Kerala Legislative Assembly consists of 140 elected members representing constituencies across 14 districts. The house is led by the Hon'ble Speaker, who maintains impartiality during legislative processes. The assembly serves as the state's supreme legislative authority, responsible for enacting laws, passing budgets, and providing oversight of state administration.")}
            </p>

            <div className="grid grid-cols-2 gap-6 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-slate-700">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase block mb-1">{t("Seats")}</span>
                <span className="font-display text-2xl font-extrabold text-[#002147]">140</span>
                <p className="text-[10px] text-slate-400 font-light mt-0.5">{t("Elected from Constituencies")}</p>
              </div>
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase block mb-1">{t("Assembly Cycle")}</span>
                <span className="font-display text-2xl font-extrabold text-[#002147]">{t("5 Years")}</span>
                <p className="text-[10px] text-slate-400 font-light mt-0.5">{t("Standard Term Duration")}</p>
              </div>
            </div>
          </div>

          {/* Architecture visual placeholder */}
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900 group">
            <img
              src="https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=600"
              alt="Niyamasabha Complex Building"
              className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#002147]/95 via-[#002147]/40 to-transparent p-8 flex flex-col justify-end text-white">
              <span className="text-[10px] text-[#C8A951] font-bold uppercase tracking-wider mb-1">
                {t("Palayam, Thiruvananthapuram")}
              </span>
              <h3 className="font-display text-lg font-bold uppercase">
                {t("The Assembly Complex")}
              </h3>
              <p className="text-xs text-slate-300 font-light mt-2 leading-relaxed">
                {t("Combining traditional Kerala architecture featuring sloping roofs and visual gables with modern grand pillars and administrative halls.")}
              </p>
            </div>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-sm mb-16">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-widest text-[#C8A951] uppercase block mb-3 flex justify-center items-center gap-1.5">
              <History className="h-4.5 w-4.5" />
              <span>{t("Chronological Line")}</span>
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-[#002147] tracking-tight uppercase">
              {t("Historical Timeline")}
            </h2>
            <div className="h-1 bg-[#C8A951] w-20 mx-auto mt-4 rounded-full" />
          </div>

          <div className="relative border-l border-slate-200 ml-4 md:ml-32 space-y-12">
            {timelineEvents.map((event, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12">
                {/* Year Badge */}
                <div className="absolute top-0 left-0 -translate-x-[calc(50%+0.5px)] md:-translate-x-[calc(128px+0.5px)] w-10 md:w-28 flex justify-center items-center">
                  <span className="bg-[#002147] text-[#C8A951] px-3 py-1 rounded-full text-xs font-bold border border-[#C8A951]/30 shadow-md">
                    {event.year}
                  </span>
                </div>
                
                {/* Visual marker point */}
                <div className="absolute top-2 left-0 -translate-x-1/2 w-4.5 h-4.5 rounded-full bg-[#C8A951] border-4 border-white shadow-sm" />

                {/* Event text content */}
                <div className="bg-slate-50/50 p-6 rounded-2xl border border-slate-100 hover:border-[#C8A951]/20 transition-colors">
                  <h3 className="font-display text-base font-bold text-[#002147] mb-2 leading-tight">
                    {event.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-light leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </motion.div>
  );
}
