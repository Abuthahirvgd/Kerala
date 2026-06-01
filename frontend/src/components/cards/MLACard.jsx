import React from "react";
import { motion } from "framer-motion";
import { User, Phone, Mail, Award, Landmark } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function MLACard({ mla }) {
  const { t } = useLanguage();

  // Color palette for party badges
  const getPartyColor = (party) => {
    switch (party) {
      case "CPI(M)":
      case "സി.പി.ഐ (എം)":
        return "bg-red-500/10 text-red-600 border-red-500/20";
      case "CPI":
      case "സി.പി.ഐ":
        return "bg-red-600/10 text-red-700 border-red-600/20";
      case "INC":
      case "ഐ.എൻ.സി":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      case "IUML":
      case "ഐ.യു.എം.എൽ":
        return "bg-green-600/10 text-green-700 border-green-600/20";
      case "BJP":
      case "ബിജെപി":
        return "bg-orange-500/10 text-orange-600 border-orange-500/20";
      case "KC(M)":
      case "കേരള കോൺഗ്രസ് (എം)":
        return "bg-emerald-500/10 text-emerald-600 border-emerald-500/20";
      default:
        return "bg-slate-500/10 text-slate-600 border-slate-500/20";
    }
  };

  const hasSpecialRole = mla.role && mla.role !== "Member" && mla.role !== "അംഗം";

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 25 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
      }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="bg-white rounded-xl border border-slate-100 p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="flex justify-between items-start mb-4">
          {/* Party Badge */}
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getPartyColor(mla.party)}`}>
            {mla.party}
          </span>
          
          {/* Special Role Tag */}
          {hasSpecialRole && (
            <span className="flex items-center gap-1 bg-[#C8A951]/10 text-[#a08232] px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border border-[#C8A951]/30">
              <Award className="h-3 w-3" />
              {mla.role}
            </span>
          )}
        </div>

        {/* Profile Silhouette Placeholder */}
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center border border-slate-200 text-[#002147] shrink-0">
            <User className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-[#002147] leading-tight">
              {mla.name}
            </h3>
            <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
              <Landmark className="h-3.5 w-3.5 text-slate-400" />
              <span>{mla.constituency} {t("Constituency")}</span>
            </p>
          </div>
        </div>

        <div className="text-xs text-slate-500 font-light space-y-1 my-3 bg-slate-50/50 p-3 rounded-lg">
          <div className="flex justify-between">
            <span className="font-medium text-slate-400">{t("District")}:</span>
            <span className="font-semibold text-slate-700">{mla.district}</span>
          </div>
        </div>
      </div>

      {/* Quick Contact Footer */}
      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px] text-slate-500">
        <a
          href={`tel:${mla.phone}`}
          className="flex items-center gap-1 hover:text-[#C8A951] transition-colors"
          title={`Call ${mla.name}`}
        >
          <Phone className="h-3 w-3 text-slate-400" />
          <span>{mla.phone}</span>
        </a>
        <a
          href={`mailto:${mla.email}`}
          className="flex items-center gap-1 hover:text-[#C8A951] transition-colors font-medium text-[#002147]"
          title={`${t("Email")} ${mla.name}`}
        >
          <Mail className="h-3 w-3 text-[#C8A951]" />
          <span>{t("Email Member")}</span>
        </a>
      </div>
    </motion.div>
  );
}
