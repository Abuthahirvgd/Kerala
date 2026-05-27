import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { Calendar, Play, FileText, CheckCircle, Clock, Video, List, AlertTriangle } from "lucide-react";

export default function Sessions() {
  const { assemblySessions, t } = useLanguage();
  const [activeTab, setActiveTab] = useState("all");

  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.5 } },
    exit: { opacity: 0 }
  };

  const filteredSessions = assemblySessions.filter((sess) => {
    if (activeTab === "concluded") return sess.status === "Concluded" || sess.status === "പൂർത്തിയായി";
    if (activeTab === "scheduled") return sess.status === "Scheduled" || sess.status === "നിശ്ചയിച്ചിരിക്കുന്നു";
    return true;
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
              {t("Legislation & Debates")}
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-black tracking-tight uppercase mb-4">
              {t("Assembly Sessions & Bills")}
            </h1>
            <p className="text-sm md:text-base text-slate-300 font-light leading-relaxed">
              {t("Track legislative calendar schedules, view bills introduced or passed during state assembly sessions, and watch high-definition broadcast archives of Niyamasabha.")}
            </p>
          </div>
        </div>

        {/* Live Broadcast Mockup Screen */}
        <div className="mb-16">
          <div className="bg-[#0b1329] rounded-3xl overflow-hidden border border-[#C8A951]/20 shadow-2xl relative">
            <div className="aspect-video w-full max-h-[480px] bg-slate-950 flex flex-col items-center justify-center relative p-6">
              
              {/* Dark Overlay Graphic */}
              <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#C8A951_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
              
              {/* Live Signal indicators */}
              <div className="absolute top-6 left-6 flex items-center gap-3 bg-black/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                <span className="text-red-500">{t("Live feed")}</span>
                <span className="text-slate-400">|</span>
                <span className="text-slate-300">{t("Offline")}</span>
              </div>

              {/* Centered Controls */}
              <div className="relative z-10 flex flex-col items-center text-center max-w-md px-4">
                <div className="w-20 h-20 bg-[#C8A951]/10 rounded-full flex items-center justify-center border border-[#C8A951]/30 mb-6 group cursor-pointer hover:bg-[#C8A951]/20 transition-all">
                  <Play className="h-8 w-8 text-[#C8A951] fill-[#C8A951] translate-x-0.5 group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="font-display text-white text-lg font-bold tracking-wide mb-2 uppercase">
                  {t("Niyamasabha Webcast Player")}
                </h3>
                <p className="text-xs text-slate-400 font-light leading-relaxed">
                  {t("Next scheduled live broadcast: 11th Session commencement on Monday, June 15, 2026 at 9:00 AM. Tune in for live house proceedings.")}
                </p>
              </div>

              {/* Bottom control bar */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-6 flex justify-between items-center text-xs text-slate-400">
                <div className="flex items-center gap-1">
                  <Video className="h-4 w-4 text-[#C8A951]" />
                  <span>{t("Standard Feed (Public Broadcast)")}</span>
                </div>
                <span>{t("Resolution: 1080p")}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sessions List Header & Tabs */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8 border-b border-slate-200 pb-6">
          <h2 className="font-display text-2xl font-bold text-[#002147] uppercase tracking-wide flex items-center gap-2">
            <List className="h-5 w-5 text-[#C8A951]" />
            <span>{t("Legislative Sessions History")}</span>
          </h2>

          <div className="flex gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
            {["all", "scheduled", "concluded"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                  activeTab === tab
                    ? "bg-[#002147] text-white"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {t(tab)}
              </button>
            ))}
          </div>
        </div>

        {/* Sessions list */}
        <div className="space-y-8">
          {filteredSessions.map((sess) => (
            <div
              key={sess.id}
              className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all duration-300 grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {/* Left Column: Metadata */}
              <div className="lg:col-span-1 space-y-4">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border tracking-wider ${
                      sess.status === "Concluded" || sess.status === "പൂർത്തിയായി"
                        ? "bg-slate-100 text-slate-600 border-slate-200"
                        : "bg-red-500/10 text-red-600 border-red-500/20"
                    }`}
                  >
                    {sess.status}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#C8A951]">
                    {sess.sittingDays} {t("Sittings")}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#002147] tracking-wide uppercase leading-tight">
                  {sess.title}
                </h3>

                <p className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[#C8A951]" />
                  <span>{sess.dates}</span>
                </p>

                <hr className="border-slate-100" />

                <p className="text-xs text-slate-500 font-light leading-relaxed">
                  {sess.summary}
                </p>
              </div>

              {/* Right Column: Bills passed Table (2 col spans on desktop) */}
              <div className="lg:col-span-2 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <FileText className="h-4 w-4 text-[#C8A951]" />
                  <span>{t("Major Bills Introduced / deliberated")}</span>
                </h4>

                <div className="border border-slate-100 rounded-2xl overflow-hidden">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100 text-[#002147] font-bold">
                        <th className="p-4">{t("Bill Name")}</th>
                        <th className="p-4">{t("Status")}</th>
                        <th className="p-4 text-right">{t("Date")}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-600">
                      {sess.billsPassed.map((bill, index) => (
                        <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-4 font-medium text-slate-700">{bill.name}</td>
                          <td className="p-4">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                                bill.status === "Passed" || bill.status === "പാസാക്കി"
                                  ? "bg-green-500/10 text-green-600 border-green-500/20"
                                  : "bg-amber-500/10 text-amber-600 border-amber-500/20"
                              }`}
                            >
                              {bill.status === "Passed" || bill.status === "പാസാക്കി" ? (
                                <CheckCircle className="h-3 w-3" />
                              ) : (
                                <Clock className="h-3 w-3" />
                              )}
                              <span>{bill.status}</span>
                            </span>
                          </td>
                          <td className="p-4 text-right text-slate-400 font-light">{bill.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </motion.div>
  );
}
