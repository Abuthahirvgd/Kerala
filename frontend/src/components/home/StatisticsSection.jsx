import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";
import { Landmark, Users, Calendar, Award, CheckCircle } from "lucide-react";

export default function StatisticsSection() {
  const { statistics, t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  // Helper to map labels to suitable Lucide icons
  const getIcon = (label) => {
    const isSeats = label === "Assembly Seats" || label === "നിയമസഭാ സീറ്റുകൾ";
    const isRuling = label.includes("Ruling") || label.includes("ഭരണപക്ഷം") || label.includes("UDF");
    const isOpposition = label.includes("Opposition") || label.includes("പ്രതിപക്ഷം") || label.includes("LDF");
    const isSession = label.includes("Session") || label.includes("സമ്മേളനം");

    if (isSeats) return <Landmark className="h-5 w-5 text-[#C8A951]" />;
    if (isRuling) return <Award className="h-5 w-5 text-[#C8A951]" />;
    if (isOpposition) return <Users className="h-5 w-5 text-[#C8A951]" />;
    if (isSession) return <Calendar className="h-5 w-5 text-[#C8A951]" />;
    return <CheckCircle className="h-5 w-5 text-[#C8A951]" />;
  };

  return (
    <section className="py-24 bg-[#f8fafc] border-y border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-[#C8A951] uppercase block mb-3">
            {t("Demographic Metrics")}
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#002147] tracking-tight">
            {t("Niyamasabha in Numbers")}
          </h2>
          <div className="h-1 bg-[#C8A951] w-24 mx-auto mt-4 rounded-full" />
        </div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {statistics.map((stat, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-[#002147]/5 rounded-xl">
                    {getIcon(stat.label)}
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    {t("Demographic Metrics")}
                  </span>
                </div>
                
                <h3 className="text-slate-500 text-sm font-medium tracking-wide uppercase">
                  {stat.label}
                </h3>
                
                <p className="font-display text-4xl font-black text-[#002147] my-3">
                  {stat.value}
                  <span className="text-2xl font-bold text-[#C8A951]">{stat.suffix}</span>
                </p>
              </div>

              <div className="pt-4 border-t border-slate-50 mt-4">
                <p className="text-xs text-slate-400 font-light">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
