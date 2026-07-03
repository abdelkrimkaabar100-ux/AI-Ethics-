import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Language, EvaluationResult } from "../types";
import { locales } from "../locales";
import { AlertCircle, ArrowRight, CheckCircle2, AlertTriangle, ShieldCheck, Sparkles, HelpCircle, CornerDownRight } from "lucide-react";

interface MoralEvaluatorProps {
  lang: Language;
}

export default function MoralEvaluator({ lang }: MoralEvaluatorProps) {
  const t = locales[lang];
  const [scenario, setScenario] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Suggested pre-loaded examples
  const examples = [
    {
      en: "I want to generate an AI ad of a leather bag showing it as fireproof and waterproof, but the actual bag is standard faux-leather and will burn easily.",
      ar: "أريد تصميم إعلان بالذكاء الاصطناعي لحقيبة جلدية يظهرها مقاومة للماء والنار تماماً، بينما الحقيبة الحقيقية مصنوعة من جلد صناعي وسريعة الاحتراق.",
      type: "ads"
    },
    {
      en: "I want to create a funny TikTok video where I clone my friend's voice and face using AI to make him say he loves eating raw onions, just for a joke.",
      ar: "أريد عمل فيديو طريف على تيك توك حيث أستنسخ وجه وصوت صديقي بالذكاء الاصطناعي لجعله يقول أنه يحب أكل البصل النيئ على سبيل المزاح الكوميدي فقط.",
      type: "likeness"
    },
    {
      en: "I want to film my actual handmade ceramic cup, and then use AI to render a beautiful rotating galaxy background behind it, with an AI voiceover listing the true dimensions and clay materials.",
      ar: "أريد تصوير كوب السيراميك الحقيقي الذي صنعته بيدي، ثم استخدام الذكاء الاصطناعي لتصميم خلفية متحركة تدور خلفه، مع تعليق صوتي يذكر أبعاده ومكوناته الحقيقية.",
      type: "safe"
    }
  ];

  const handleEvaluate = async (textToEvaluate = scenario) => {
    const activeText = textToEvaluate.trim();
    if (!activeText) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scenario: activeText }),
      });

      if (!response.ok) {
        throw new Error(lang === "ar" ? "فشل الاتصال بالخادم الذكي. يرجى المحاولة لاحقاً." : "Failed to connect to the evaluation server. Please try again.");
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const getVerdictStyles = (verdict: string) => {
    const lower = verdict.toLowerCase();
    if (lower.includes("unethical") || lower.includes("forbidden") || lower.includes("محرم") || lower.includes("غير")) {
      return {
        bg: "bg-red-950/20 border-red-900/60 text-red-400",
        icon: <AlertCircle className="w-5 h-5 text-red-400 animate-pulse" />,
        accent: "border-red-500",
        badge: "bg-red-500/10 text-red-400 border border-red-500/20"
      };
    } else if (lower.includes("dangerous") || lower.includes("خطر")) {
      return {
        bg: "bg-amber-950/20 border-amber-900/60 text-amber-400",
        icon: <AlertTriangle className="w-5 h-5 text-amber-400" />,
        accent: "border-amber-500",
        badge: "bg-amber-500/10 text-amber-400 border border-amber-500/20"
      };
    } else {
      return {
        bg: "bg-emerald-950/20 border-emerald-900/60 text-brand-gold",
        icon: <ShieldCheck className="w-5 h-5 text-brand-gold" />,
        accent: "border-brand-gold",
        badge: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
      };
    }
  };

  return (
    <section id="evaluator-section" className="py-16 border-b border-emerald-950/40 relative">
      <div className="absolute top-[20%] right-[-5%] w-[35%] h-[35%] rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-mono tracking-widest text-brand-gold uppercase block">
            {lang === "ar" ? "الفحص والتحليل الأخلاقي" : "INTERACTIVE SANDBOX"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t.evalTitle}
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            {t.evalSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Input Panel */}
          <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-emerald-950/10 border border-emerald-900/40 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-white">
                <HelpCircle className="w-5 h-5 text-brand-gold" />
                <h4 className="font-bold text-sm sm:text-base">
                  {lang === "ar" ? "صف فكرتك أو طريقة استخدامك للذكاء الاصطناعي:" : "Describe your AI concept / implementation:"}
                </h4>
              </div>

              <textarea
                value={scenario}
                onChange={(e) => setScenario(e.target.value)}
                placeholder={t.evalPlaceholder}
                className="w-full min-h-[140px] p-4 rounded-2xl bg-emerald-950/30 border border-emerald-900/60 focus:border-brand-gold/60 focus:outline-none text-sm text-white placeholder-gray-500 leading-relaxed resize-none transition-all"
              />

              {/* Examples suggestion */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-brand-gold uppercase tracking-wider block font-semibold">
                  {lang === "ar" ? "أو جرب حالة جاهزة بنقرة واحدة:" : "Or load an interactive case study:"}
                </span>
                <div className="space-y-1.5">
                  {examples.map((ex, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setScenario(ex[lang]);
                        handleEvaluate(ex[lang]);
                      }}
                      className="w-full text-start p-2.5 rounded-xl border border-emerald-900/30 bg-emerald-950/20 hover:bg-emerald-950/60 hover:border-emerald-800 text-xs text-gray-400 hover:text-emerald-200 transition-all flex items-center gap-2 group cursor-pointer"
                    >
                      <CornerDownRight className="w-3.5 h-3.5 text-brand-gold flex-shrink-0 opacity-40 group-hover:opacity-100 transition-opacity" />
                      <span className="truncate">{ex[lang]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Submit area */}
            <div className="pt-4 border-t border-emerald-900/20 flex flex-col sm:flex-row items-center gap-4">
              <button
                disabled={loading || !scenario.trim()}
                onClick={() => handleEvaluate()}
                className={`w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-800 to-emerald-900 hover:from-emerald-700 hover:to-emerald-800 disabled:from-emerald-950 disabled:to-emerald-950 text-white font-medium shadow-md transition-all flex items-center justify-center gap-2 text-xs cursor-pointer border border-emerald-500/10 disabled:border-emerald-900/40`}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-brand-gold" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>{t.evalEvaluating}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-brand-gold" />
                    <span>{t.evalSubmit}</span>
                  </>
                )}
              </button>

              {error && (
                <span className="text-xs text-red-400 font-mono text-center sm:text-start leading-tight">
                  {error}
                </span>
              )}
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-6 flex flex-col justify-center min-h-[350px]">
            <AnimatePresence mode="wait">
              {!result && !loading && (
                <motion.div
                  key="no-result"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center p-8 border border-dashed border-emerald-900/40 rounded-3xl bg-emerald-950/5 space-y-3"
                >
                  <div className="p-4 rounded-full bg-emerald-950/30 border border-emerald-900/40 text-emerald-400">
                    <ShieldCheck className="w-10 h-10 animate-pulse text-brand-gold" />
                  </div>
                  <h4 className="text-white font-bold text-sm sm:text-base">
                    {lang === "ar" ? "في انتظار الفحص الأخلاقي" : "Awaiting Evaluation"}
                  </h4>
                  <p className="text-gray-400 text-xs max-w-sm">
                    {lang === "ar"
                      ? "أدخل فكرتك في الحقل المقابل أو انقر على أحد النماذج المقترحة وسنقوم بفحصها بالتفصيل بناءً على مبادئ الشرف للامتثال."
                      : "Input your workflow on the left or load a case study. We will analyze the integrity and legal boundaries instantly."}
                  </p>
                </motion.div>
              )}

              {loading && (
                <motion.div
                  key="loading-eval"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center p-8 border border-emerald-900/30 rounded-3xl bg-emerald-950/20 space-y-4"
                >
                  <div className="relative">
                    <div className="w-14 h-14 rounded-full border-2 border-emerald-900 border-t-brand-gold animate-spin" />
                    <ShieldCheck className="w-6 h-6 text-brand-gold absolute inset-0 m-auto animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-white font-bold text-sm sm:text-base">
                      {lang === "ar" ? "تحليل مصفوفة الأخلاق..." : "Consulting Ethical Foundations..."}
                    </h4>
                    <p className="text-gray-400 text-xs">
                      {lang === "ar" ? "يتم تقييم الفكرة بذكاء وفق مبادئ عبد الكريم للامتثال" : "Reviewing logic against transparency and likeness regulations"}
                    </p>
                  </div>
                </motion.div>
              )}

              {result && !loading && (
                <motion.div
                  key="result-card"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="h-full p-6 sm:p-8 rounded-3xl bg-emerald-950/30 border border-emerald-900/40 space-y-6 flex flex-col justify-between"
                >
                  {/* Verdict Header */}
                  <div className={`p-4 rounded-2xl border flex items-center gap-3 ${getVerdictStyles(result.verdictEn).bg}`}>
                    {getVerdictStyles(result.verdictEn).icon}
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-mono tracking-wider uppercase block opacity-60">
                        {t.evalResultVerdict}
                      </span>
                      <h4 className="font-bold text-sm sm:text-base leading-tight">
                        {lang === "ar" ? result.verdictAr : result.verdictEn}
                      </h4>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="space-y-4">
                    {/* Reason */}
                    <div className="space-y-1.5 text-start">
                      <span className="text-xs font-mono text-brand-gold block font-semibold">
                        {t.evalResultAnalysis}
                      </span>
                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                        {lang === "ar" ? result.reasonAr : result.reasonEn}
                      </p>
                    </div>

                    {/* Ethical Alternative */}
                    <div className="space-y-1.5 p-4 rounded-2xl bg-emerald-950/50 border border-emerald-900/40 text-start">
                      <div className="flex items-center gap-2 text-brand-gold font-semibold text-xs font-mono">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{t.evalResultAlternative}</span>
                      </div>
                      <p className="text-xs text-gray-300 leading-relaxed pt-1">
                        {lang === "ar" ? result.alternativeAr : result.alternativeEn}
                      </p>
                    </div>
                  </div>

                  {/* Abdelkrim's Advice Quote */}
                  <div className="pt-4 border-t border-emerald-900/20 text-start relative overflow-hidden">
                    <span className="text-[10px] font-mono text-brand-gold/60 uppercase tracking-widest block font-bold mb-1">
                      {t.evalResultAdvice}
                    </span>
                    <blockquote className="text-xs text-emerald-200 leading-relaxed italic pl-3 border-l-2 border-brand-gold/40">
                      {lang === "ar" ? result.adviceAr : result.adviceEn}
                    </blockquote>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
