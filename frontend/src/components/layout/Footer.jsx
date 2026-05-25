import React from "react";
import { Link } from "react-router-dom";
import { Landmark, Mail, Phone, MapPin, ExternalLink, ShieldCheck } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0b1329] text-slate-300 border-t border-[#C8A951]/20">
      {/* Top Gold Bar accent */}
      <div className="h-1.5 bg-gradient-to-r from-[#002147] via-[#C8A951] to-[#002147]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand and Description */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <div className="p-2 bg-[#C8A951] rounded-lg">
                <Landmark className="h-5 w-5 text-[#002147]" />
              </div>
              <div>
                <h4 className="font-display text-white text-lg font-bold uppercase tracking-wider leading-none">
                  Niyamasabha
                </h4>
                <p className="text-[10px] text-[#C8A951] font-semibold tracking-widest uppercase mt-0.5">
                  Kerala Legislative Assembly
                </p>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed font-light">
              The supreme legislative body of the State of Kerala, serving the public and advancing democratic governance through robust policymaking, public debate, and legislative accountability.
            </p>
            <div className="flex items-center gap-2 pt-2 text-[#C8A951] text-xs font-semibold tracking-wider uppercase">
              <ShieldCheck className="h-4 w-4" />
              <span>Official Government Portal</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-white font-display text-sm font-bold tracking-widest uppercase relative after:content-[''] after:block after:w-8 after:h-0.5 after:bg-[#C8A951] after:mt-2">
              Assembly Links
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/ministers" className="hover:text-[#C8A951] transition-colors flex items-center gap-1.5">
                  Council of Ministers
                </Link>
              </li>
              <li>
                <Link to="/mlas" className="hover:text-[#C8A951] transition-colors flex items-center gap-1.5">
                  Members of Legislative Assembly (MLAs)
                </Link>
              </li>
              <li>
                <Link to="/departments" className="hover:text-[#C8A951] transition-colors flex items-center gap-1.5">
                  Government Departments
                </Link>
              </li>
              <li>
                <Link to="/sessions" className="hover:text-[#C8A951] transition-colors flex items-center gap-1.5">
                  Assembly Sessions & Bills
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#C8A951] transition-colors flex items-center gap-1.5">
                  History & Architecture
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h4 className="text-white font-display text-sm font-bold tracking-widest uppercase relative after:content-[''] after:block after:w-8 after:h-0.5 after:bg-[#C8A951] after:mt-2">
              Contact Info
            </h4>
            <ul className="space-y-4 text-sm font-light">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#C8A951] shrink-0 mt-0.5" />
                <span>Niyamasabha Complex, Palayam, Thiruvananthapuram, Kerala, PIN - 695033</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#C8A951]" />
                <span>0471 - 2305830, 2512000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#C8A951]" />
                <span>secretary@niyamasabha.nic.in</span>
              </li>
            </ul>
          </div>

          {/* External Links */}
          <div className="space-y-6">
            <h4 className="text-white font-display text-sm font-bold tracking-widest uppercase relative after:content-[''] after:block after:w-8 after:h-0.5 after:bg-[#C8A951] after:mt-2">
              Important Sites
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="https://kerala.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#C8A951] transition-colors flex items-center gap-1"
                >
                  Government of Kerala <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://chiefminister.kerala.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#C8A951] transition-colors flex items-center gap-1"
                >
                  Chief Minister's Office <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://sansad.in/ls"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#C8A951] transition-colors flex items-center gap-1"
                >
                  Lok Sabha Secretariat <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://election.kerala.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#C8A951] transition-colors flex items-center gap-1"
                >
                  Chief Electoral Officer <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-white/10 my-12" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-400">
          <p>© {currentYear} Kerala Legislative Assembly Secretariat. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:underline hover:text-white">Privacy Policy</a>
            <a href="#terms" className="hover:underline hover:text-white">Terms of Use</a>
            <a href="#disclaimer" className="hover:underline hover:text-white">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
