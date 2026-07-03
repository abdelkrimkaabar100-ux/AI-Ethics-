import { useState, useEffect } from "react";
import { Language } from "./types";
import { locales } from "./locales";
import Hero from "./components/Hero";
import Principles from "./components/Principles";
import EthicsLibrary from "./components/EthicsLibrary";
import MoralEvaluator from "./components/MoralEvaluator";
import CharterBuilder from "./components/CharterBuilder";
import { Shield, Sparkles, Heart } from "lucide-react";

export default function App() {
  // Auto-detect browser/phone language, default to Arabic if detected, else English
  const [lang, setLang] = useState<Language>(() => {
    if (typeof navigator !== "undefined" && navigator.language) {
      return navigator.language.toLowerCase().startsWith("ar") ? "ar" : "en";
    }
    return "en";
  });

  const [activeSection, setActiveSection] = useState("principles");

  // Keep document metadata in sync with language selection
  useEffect(() => {
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [lang]);

  const t = locales[lang];

  return (
    <div className="min-h-screen bg-[#060a09] selection:bg-brand-gold/30 selection:text-white print:bg-white text-gray-100">
      {/* Immersive background texture overlay */}
      <div className="fixed inset-0 bg-[radial-gradient(#11221e_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

      {/* Hero Section with integrated Header & Language toggles */}
      <Hero
        lang={lang}
        setLang={setLang}
        activeSection={activeSection}
        setActiveSection={(sec) => {
          setActiveSection(sec);
          document.getElementById(`${sec}-section`)?.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* Main content body */}
      <main className="relative z-10 space-y-4 pb-16">
        {/* Core Principles Showcase */}
        <div id="principles" className="scroll-mt-6">
          <Principles lang={lang} />
        </div>

        {/* Dynamic & Interactive AI Ethics Library */}
        <div id="library" className="scroll-mt-6">
          <EthicsLibrary lang={lang} />
        </div>

        {/* AI Moral Evaluator (Ethics Sandbox) */}
        <div id="evaluator" className="scroll-mt-6">
          <MoralEvaluator lang={lang} />
        </div>

        {/* Bilingual AI Ethics Charter Builder */}
        <div id="charter" className="scroll-mt-6">
          <CharterBuilder lang={lang} />
        </div>
      </main>

      {/* Bilingual Footer */}
      <footer className="relative border-t border-emerald-950/60 bg-emerald-950/20 py-12 z-10 print:hidden text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-emerald-900/10 pb-6">
            <div className="flex items-center gap-2.5 text-start">
              <div className="p-2 rounded-xl bg-emerald-900/30 border border-emerald-800/40 text-brand-gold">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <span className="block font-mono text-[9px] tracking-widest text-brand-gold uppercase">
                  {lang === "ar" ? "الفكر والأمانة" : "TRUTH & INTEGRITY"}
                </span>
                <h4 className="text-sm font-bold text-emerald-100">
                  {t.title}
                </h4>
              </div>
            </div>

            <div className="text-xs text-brand-gold font-mono bg-brand-gold/5 border border-brand-gold/10 px-4 py-2 rounded-2xl max-w-sm leading-normal">
              <Sparkles className="w-3.5 h-3.5 inline me-1.5 animate-pulse text-brand-gold" />
              <span>{t.footerNote}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-mono">
            <p>
              &copy; {new Date().getFullYear()} {t.footerCredit}
            </p>
            <p className="flex items-center gap-1.5">
              <span>{lang === "ar" ? "صنع بحب لخدمة المجتمع" : "Made with care for creators"}</span>
              <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
