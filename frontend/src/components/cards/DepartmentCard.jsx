import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ExternalLink, Mail, User } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function DepartmentCard({ dept }) {
  const { t } = useLanguage();

  // Dynamically resolve icon from string
  const IconComponent = Icons[dept.iconName] || Icons.FileText;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
      }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="group bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Icon & Title */}
        <div className="flex items-center gap-4 mb-5">
          <div className="w-12 h-12 bg-[#002147]/5 group-hover:bg-[#C8A951]/10 rounded-xl flex items-center justify-center text-[#002147] group-hover:text-[#C8A951] transition-colors shrink-0">
            <IconComponent className="h-6 w-6 transition-transform duration-500 group-hover:rotate-6" />
          </div>
          <h3 className="font-display text-base font-bold text-[#002147] leading-snug group-hover:text-[#C8A951] transition-colors">
            {dept.name}
          </h3>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-500 font-light leading-relaxed mb-6">
          {dept.description}
        </p>

        {/* Minister Tag */}
        <div className="flex items-center gap-2 border-t border-slate-100 pt-4 pb-2">
          <User className="h-4 w-4 text-[#C8A951]" />
          <span className="text-xs text-slate-400 font-medium">{t("Minister In-Charge:")}</span>
          <span className="text-xs text-[#002147] font-bold ml-auto">{dept.minister}</span>
        </div>
      </div>

      {/* Action Links */}
      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
        <a
          href={`mailto:${dept.email}`}
          className="inline-flex items-center gap-1 text-slate-500 hover:text-[#C8A951] transition-colors"
        >
          <Mail className="h-4 w-4" />
          <span>{t("Contact")}</span>
        </a>
        
        <a
          href={dept.website}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-[#002147] hover:text-[#C8A951] transition-colors bg-slate-50 hover:bg-[#C8A951]/5 px-3 py-1.5 rounded-lg border border-slate-100"
        >
          <span>{t("Official Site")}</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </motion.div>
  );
}
