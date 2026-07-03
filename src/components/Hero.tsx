import { motion } from "motion/react";
import { Language } from "../types";
import { locales } from "../locales";
import { Globe, Shield, Sparkles, UserCheck } from "lucide-react";

const ethicsSeal = "/src/assets/images/ai_ethics_seal_1783121846450.jpg";

interface HeroProps {
  lang: Language;
  setLang: (lang: Language) => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Hero({ lang, setLang, activeSection, setActiveSection }: HeroProps) {
  const t = locales[lang];

  return (
    <header id="hero-section" className="relative overflow-hidden pt-12 pb-16 border-b border-emerald-950/40 bg-gradient-to-b from-emerald-950/10 via-transparent to-transparent">
      {/* Decorative ambient background glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[45%] h-[45%] rounded-full bg-brand-gold/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation bar inside hero */}
        <div className="flex items-center justify-between pb-8 border-b border-emerald-900/20 mb-12">
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="relative w-12 h-12 rounded-xl overflow-hidden border border-emerald-500/20 shadow-lg shadow-emerald-950/40"
            >
              <img
                src={ethicsSeal}
                alt="AI Ethics Seal"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div>
              <span className="block font-mono text-[10px] tracking-widest text-brand-gold uppercase">
                {lang === "ar" ? "مبادرة عبد الكريم" : "Abdelkrim's Initiative"}
              </span>
              <h1 className="text-lg font-bold text-emerald-100 tracking-tight leading-none">
                {t.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick sections navigation */}
            <div className="hidden md:flex items-center bg-emerald-950/30 border border-emerald-900/40 rounded-full p-1 text-xs">
              <button
                onClick={() => setActiveSection("principles")}
                className={`px-4 py-1.5 rounded-full transition-all duration-200 ${
                  activeSection === "principles"
                    ? "bg-emerald-900/60 text-brand-gold font-medium"
                    : "text-gray-400 hover:text-emerald-200"
                }`}
              >
                {t.navPrinciples}
              </button>
              <button
                onClick={() => setActiveSection("library")}
                className={`px-4 py-1.5 rounded-full transition-all duration-200 ${
                  activeSection === "library"
                    ? "bg-emerald-900/60 text-brand-gold font-medium"
                    : "text-gray-400 hover:text-emerald-200"
                }`}
              >
                {t.navLibrary}
              </button>
              <button
                onClick={() => setActiveSection("evaluator")}
                className={`px-4 py-1.5 rounded-full transition-all duration-200 ${
                  activeSection === "evaluator"
                    ? "bg-emerald-900/60 text-brand-gold font-medium"
                    : "text-gray-400 hover:text-emerald-200"
                }`}
              >
                {t.navEvaluator}
              </button>
              <button
                onClick={() => setActiveSection("charter")}
                className={`px-4 py-1.5 rounded-full transition-all duration-200 ${
                  activeSection === "charter"
                    ? "bg-emerald-900/60 text-brand-gold font-medium"
                    : "text-gray-400 hover:text-emerald-200"
                }`}
              >
                {t.navCharter}
              </button>
            </div>

            {/* Language Switcher Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-full border border-emerald-800/60 bg-emerald-950/20 hover:bg-emerald-950/50 hover:border-brand-gold/60 text-emerald-200 transition-all shadow-sm cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-brand-gold" />
              <span>{t.languageToggle}</span>
            </motion.button>
          </div>
        </div>

        {/* Hero main body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-start">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-900/70 text-xs text-brand-gold font-mono"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-brand-gold" />
              <span>{t.founderBadge}</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]"
            >
              {t.subtitle}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl"
            >
              {t.founderDesc}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <button
                onClick={() => {
                  setActiveSection("evaluator");
                  document.getElementById("evaluator-section")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-800 to-emerald-900 hover:from-emerald-700 hover:to-emerald-800 text-white font-medium shadow-lg shadow-emerald-950/50 transition-all flex items-center gap-2 text-sm border border-emerald-500/20 cursor-pointer"
              >
                <Shield className="w-4 h-4 text-brand-gold" />
                <span>{t.navEvaluator}</span>
              </button>
              <button
                onClick={() => {
                  setActiveSection("charter");
                  document.getElementById("charter-section")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-6 py-3 rounded-xl bg-emerald-950/50 hover:bg-emerald-950/80 text-emerald-200 hover:text-white border border-emerald-800/60 hover:border-brand-gold/60 font-medium transition-all flex items-center gap-2 text-sm cursor-pointer"
              >
                <UserCheck className="w-4 h-4 text-brand-gold" />
                <span>{t.navCharter}</span>
              </button>
            </motion.div>
          </div>

          {/* Right side: large glowing seal image with stats overlay */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative flex justify-center items-center"
          >
            {/* Ambient circular pulse */}
            <div className="absolute w-72 h-72 rounded-full bg-emerald-500/10 animate-ping duration-[3000ms] pointer-events-none" />
            <div className="absolute w-64 h-64 rounded-full bg-brand-gold/5 blur-2xl pointer-events-none" />

            {/* Emblem visual card */}
            <div className="relative p-6 rounded-3xl bg-emerald-950/30 border border-emerald-900/40 shadow-2xl shadow-black backdrop-blur-sm max-w-xs text-center space-y-4">
              <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-2 border-brand-gold p-1 bg-emerald-950/80 shadow-inner">
                <img
                  src={ethicsSeal}
                  alt="AI Ethics Seal"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-mono tracking-wider text-brand-gold uppercase block">
                  {lang === "ar" ? "معتمد أخلاقياً" : "ETHICALLY CERTIFIED"}
                </span>
                <h3 className="text-white font-bold text-lg leading-tight">
                  {lang === "ar" ? "أمانة الذكاء الاصطناعي" : "AI Integrity Seal"}
                </h3>
                <p className="text-gray-400 text-xs">
                  {lang === "ar"
                    ? "الصدق يبني الثقة، والثقة تبني الغد"
                    : "Honesty builds trust, and trust builds tomorrow"}
                </p>
              </div>

              {/* Founder quote summary */}
              <div className="bg-emerald-950/70 p-3 rounded-xl border border-emerald-900/60 text-left text-[11px] text-emerald-200/90 leading-normal font-mono">
                {lang === "ar" ? (
                  <p className="text-center">« الصدق والثقة هي أهم شيء لهذا لا ننسى الأخلاق »</p>
                ) : (
                  <p className="text-center">"Honesty and trust are the most important things, so let us not forget ethics."</p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
