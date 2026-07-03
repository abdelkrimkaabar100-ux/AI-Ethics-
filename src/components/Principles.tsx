import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Language } from "../types";
import { locales } from "../locales";
import { AlertTriangle, CheckCircle2, FileText, Info, HelpCircle, Sparkles, MessageSquareQuote, ShieldAlert } from "lucide-react";

interface PrinciplesProps {
  lang: Language;
}

export default function Principles({ lang }: PrinciplesProps) {
  const t = locales[lang];
  const [activeTab, setActiveTab] = useState<"p1" | "p2">("p1");

  return (
    <section id="principles-section" className="py-16 border-b border-emerald-950/40 relative">
      <div className="absolute top-[40%] left-[-5%] w-[35%] h-[35%] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-mono tracking-widest text-brand-gold uppercase block">
            {lang === "ar" ? "الفكر الأخلاقي والتأسيس" : "FOUNDATIONAL ETHICS"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t.principlesTitle}
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            {t.principlesSubtitle}
          </p>
        </div>

        {/* Tab Switcher for Principles */}
        <div className="flex justify-center mb-8">
          <div className="bg-emerald-950/20 border border-emerald-900/60 p-1.5 rounded-2xl flex max-w-md w-full">
            <button
              onClick={() => setActiveTab("p1")}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-medium transition-all ${
                activeTab === "p1"
                  ? "bg-emerald-900/60 text-brand-gold border border-emerald-800 shadow-sm"
                  : "text-gray-400 hover:text-emerald-200"
              }`}
            >
              {lang === "ar" ? "1. الصدق في الإعلانات" : "1. Truth in Ads"}
            </button>
            <button
              onClick={() => setActiveTab("p2")}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-medium transition-all ${
                activeTab === "p2"
                  ? "bg-emerald-900/60 text-brand-gold border border-emerald-800 shadow-sm"
                  : "text-gray-400 hover:text-emerald-200"
              }`}
            >
              {lang === "ar" ? "2. حماية الصورة الشخصية" : "2. Person Likeness"}
            </button>
          </div>
        </div>

        {/* Content displays with transition */}
        <AnimatePresence mode="wait">
          {activeTab === "p1" ? (
            <motion.div
              key="p1-content"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Abdelkrim's Writing Quote Card */}
              <div className="lg:col-span-6 space-y-6">
                <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-950/30 to-emerald-950/10 border border-emerald-900/50 shadow-xl space-y-4">
                  <div className="absolute top-4 right-4 text-brand-gold/10 pointer-events-none">
                    <MessageSquareQuote className="w-16 h-16" />
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-900/40 border border-emerald-800/40 text-brand-gold">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-emerald-100">
                      {t.p1Title}
                    </h3>
                  </div>

                  <p className="text-gray-200 text-sm sm:text-base leading-relaxed italic border-l-2 border-brand-gold/50 pl-4 py-1 font-sans">
                    {t.p1Quote}
                  </p>

                  {/* Original Arabic Scripture Card */}
                  {lang === "en" && (
                    <div className="mt-4 p-4 rounded-2xl bg-emerald-950/40 border border-emerald-900/50 space-y-2">
                      <span className="text-xs font-mono text-brand-gold block font-semibold">
                        {t.p1ArOriginalLabel} (العربية):
                      </span>
                      <p className="text-xs text-gray-400 leading-relaxed font-arabic text-right dir-rtl">
                        {t.p1ArOriginalText}
                      </p>
                    </div>
                  )}

                  <div className="text-[11px] font-mono text-brand-gold bg-brand-gold/5 border border-brand-gold/10 rounded-lg px-3 py-1.5 inline-block">
                    {lang === "ar" ? "✍️ بقلم أخوكم عبد الكريم الكعبر" : "✍️ Written by Abdelkrim Kaabar"}
                  </div>
                </div>
              </div>

              {/* Interactive Visual Comparison Widget */}
              <div className="lg:col-span-6 space-y-6">
                <div className="p-6 sm:p-8 rounded-3xl bg-emerald-950/20 border border-emerald-900/40 space-y-6">
                  <div className="flex items-center gap-2">
                    <Info className="w-5 h-5 text-brand-gold" />
                    <h4 className="font-bold text-white text-base">
                      {t.p1CompareTitle}
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Unethical Ad card */}
                    <div className="p-5 rounded-2xl bg-red-950/10 border border-red-900/30 space-y-3 relative overflow-hidden group hover:border-red-900/60 transition-all">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-full blur-xl" />
                      <div className="flex items-center gap-2 text-red-400">
                        <AlertTriangle className="w-5 h-5" />
                        <span className="text-xs font-mono font-bold tracking-wider uppercase">
                          {t.p1CompareBad}
                        </span>
                      </div>
                      <h5 className="text-sm font-bold text-red-200">
                        {lang === "ar" ? "الكذب والتزييف الكامل" : "Virtual Fabrication"}
                      </h5>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {t.p1CompareBadDesc}
                      </p>
                      <div className="pt-2 flex items-center gap-1.5 text-red-400 text-[10px] font-mono">
                        <span>❌ {lang === "ar" ? "يخيب ظن العميل" : "Customer feels lied to"}</span>
                      </div>
                    </div>

                    {/* Ethical Ad card */}
                    <div className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-900/50 space-y-3 relative overflow-hidden group hover:border-emerald-800 transition-all">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl" />
                      <div className="flex items-center gap-2 text-brand-gold">
                        <CheckCircle2 className="w-5 h-5" />
                        <span className="text-xs font-mono font-bold tracking-wider uppercase">
                          {t.p1CompareGood}
                        </span>
                      </div>
                      <h5 className="text-sm font-bold text-emerald-200">
                        {lang === "ar" ? "تصوير حقيقي + تحسين بالذكاء" : "Physical Reality + AI Enhancements"}
                      </h5>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {t.p1CompareGoodDesc}
                      </p>
                      <div className="pt-2 flex items-center gap-1.5 text-brand-gold text-[10px] font-mono">
                        <span>✅ {lang === "ar" ? "الصدق والثقة أساس العمل" : "Builds absolute customer loyalty"}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-900/20 border border-emerald-800/40 text-xs text-gray-300 leading-relaxed space-y-2">
                    <span className="font-bold text-white block">
                      {lang === "ar" ? "لماذا هذا البديل؟" : "Why this alternative?"}
                    </span>
                    <p>
                      {lang === "ar"
                        ? "باستخدام ذكاء اصطناعي يعتمد على صورة منتج حقيقي ملموس، تقدم للعميل التجربة الحقيقية. الذكاء الاصطناعي يُستخدم لتسهيل الحركة وتوفير التكلفة الإعلانية، وليس لخلق وهم كاذب."
                        : "By anchoring your AI models with high-fidelity footage of your physical product, you preserve the trust matrix. AI serves to enhance rendering efficiency and translation, not to forge fantasy product experiences."}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="p2-content"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Card representing Principle 2 */}
              <div className="lg:col-span-6 space-y-6">
                <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-950/30 to-emerald-950/10 border border-emerald-900/50 shadow-xl space-y-4">
                  <div className="absolute top-4 right-4 text-brand-gold/10 pointer-events-none">
                    <MessageSquareQuote className="w-16 h-16" />
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-900/40 border border-emerald-800/40 text-brand-gold">
                      <ShieldAlert className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-emerald-100">
                      {t.p2Title}
                    </h3>
                  </div>

                  <p className="text-gray-200 text-sm sm:text-base leading-relaxed italic border-l-2 border-brand-gold/50 pl-4 py-1 font-sans">
                    {t.p2Quote}
                  </p>

                  {lang === "en" && (
                    <div className="mt-4 p-4 rounded-2xl bg-emerald-950/40 border border-emerald-900/50 space-y-2">
                      <span className="text-xs font-mono text-brand-gold block font-semibold">
                        Original Arabic Text:
                      </span>
                      <p className="text-xs text-gray-400 leading-relaxed font-arabic text-right dir-rtl">
                        {t.p2ArOriginalText}
                      </p>
                    </div>
                  )}

                  <div className="text-[11px] font-mono text-brand-gold bg-brand-gold/5 border border-brand-gold/10 rounded-lg px-3 py-1.5 inline-block">
                    {lang === "ar" ? "✍️ فكرة وإعداد عبد الكريم الكعبر" : "✍️ Conceived by Abdelkrim Kaabar"}
                  </div>
                </div>
              </div>

              {/* Legal and Ethical Compliance Rules */}
              <div className="lg:col-span-6 space-y-6">
                <div className="p-6 sm:p-8 rounded-3xl bg-emerald-950/20 border border-emerald-900/40 space-y-6">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-brand-gold" />
                    <h4 className="font-bold text-white text-base">
                      {lang === "ar" ? "قوانين حماية الحقوق الرقمية" : "Likeness Protection Standards"}
                    </h4>
                  </div>

                  <div className="space-y-4">
                    {/* Rule 1 */}
                    <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-900/40 flex items-start gap-3">
                      <div className="p-2 rounded-xl bg-emerald-900/50 text-brand-gold mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div className="space-y-1">
                        <h5 className="text-sm font-bold text-white">
                          {t.p2Rule1}
                        </h5>
                        <p className="text-xs text-gray-400 leading-relaxed">
                          {t.p2Rule1Desc}
                        </p>
                      </div>
                    </div>

                    {/* Rule 2 */}
                    <div className="p-4 rounded-2xl bg-red-950/10 border border-red-900/20 flex items-start gap-3">
                      <div className="p-2 rounded-xl bg-red-900/20 text-red-400 mt-0.5">
                        <AlertTriangle className="w-4 h-4" />
                      </div>
                      <div className="space-y-1">
                        <h5 className="text-sm font-bold text-red-200">
                          {t.p2Rule2}
                        </h5>
                        <p className="text-xs text-gray-400 leading-relaxed">
                          {t.p2Rule2Desc}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-brand-gold/5 border border-brand-gold/10 text-xs text-gray-300 leading-relaxed space-y-2">
                    <span className="font-bold text-brand-gold block">
                      {lang === "ar" ? "المسؤولية القانونية والفبركة" : "Legal Liability and Fabrications"}
                    </span>
                    <p>
                      {lang === "ar"
                        ? "الصورة الشخصية لأي إنسان محمية قانوناً في أغلب الأنظمة الدولية ولا يجوز تعديلها أو تركيب أفعال وهمية عليها، حتى لو كان الغرض الضحك أو بنية طيبة، لأنها قد تنطوي على تزييف للوعي أو إساءة استخدام."
                        : "A person's image and voice is a legally protected digital asset in almost all jurisdictions. Synthesizing or fabricating actions they did not perform is illegal without explicit physical contracts, regardless of comedic intent."}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
