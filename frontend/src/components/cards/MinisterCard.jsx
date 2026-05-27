import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Award } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function MinisterCard({ minister }) {
  const { t } = useLanguage();

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 35 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
      }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl overflow-hidden hover:border-[#C8A951]/40 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Profile Image & Gold Tag */}
        <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
          <img
            src={minister.image}
            alt={minister.name}
            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
          />
          <div className="absolute top-4 right-4 bg-[#002147]/90 text-white px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border border-[#C8A951]/40 backdrop-blur-sm">
            {minister.party}
          </div>
        </div>

        {/* Info */}
        <div className="p-6">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#C8A951] uppercase mb-2">
            <Award className="h-3.5 w-3.5" />
            <span>{t("Hon'ble Minister")}</span>
          </div>
          
          <h3 className="font-display text-lg font-bold text-[#002147] group-hover:text-[#C8A951] transition-colors leading-tight mb-2">
            {minister.name}
          </h3>

          <p className="text-xs text-slate-500 font-medium mb-4">
            {t("Constituency")}: <span className="text-[#002147] font-semibold">{minister.constituency} ({minister.district})</span>
          </p>

          <hr className="border-slate-100 my-4" />

          {/* Portfolios */}
          <div className="space-y-1.5">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">{t("Portfolios")}</span>
            <p className="text-sm text-slate-700 font-light line-clamp-3 leading-relaxed">
              {minister.portfolio}
            </p>
          </div>
        </div>
      </div>

      {/* Footer Contact Details */}
      <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 gap-2">
        <a
          href={`tel:${minister.phone}`}
          className="flex items-center gap-1.5 hover:text-[#C8A951] transition-colors"
          title={t("Call Minister")}
        >
          <Phone className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#C8A951] transition-colors" />
          <span>{minister.phone}</span>
        </a>
        <a
          href={`mailto:${minister.email}`}
          className="flex items-center gap-1.5 hover:text-[#C8A951] transition-colors font-medium text-[#002147]"
          title={t("Email Minister")}
        >
          <Mail className="h-3.5 w-3.5 text-[#C8A951]" />
          <span>{t("Email")}</span>
        </a>
      </div>
    </motion.div>
  );
}
