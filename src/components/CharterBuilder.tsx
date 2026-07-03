import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Language, CharterResult } from "../types";
import { locales } from "../locales";
import { Award, Copy, Check, Printer, FileText, Sparkles, Building, CheckSquare, Square, Download, Share2 } from "lucide-react";

const ethicsSeal = "/src/assets/images/ai_ethics_seal_1783121846450.jpg";

interface CharterBuilderProps {
  lang: Language;
}

export default function CharterBuilder({ lang }: CharterBuilderProps) {
  const t = locales[lang];
  const [creatorName, setCreatorName] = useState("");
  const [creatorType, setCreatorType] = useState("");
  const [commitments, setCommitments] = useState<string[]>([
    "advertising_truth",
    "likeness_consent",
    "ai_disclosure"
  ]);

  const [loading, setLoading] = useState(false);
  const [charter, setCharter] = useState<CharterResult | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleCommitment = (key: string) => {
    if (commitments.includes(key)) {
      setCommitments(commitments.filter((k) => k !== key));
    } else {
      setCommitments([...commitments, key]);
    }
  };

  const handleGenerateCharter = async () => {
    if (!creatorName.trim()) return;
    setLoading(true);

    // Human-readable commitments mapped for prompt
    const mappedCommitments = commitments.map((c) => {
      if (c === "advertising_truth") return "Never lying or fabricating unrealistic quality in AI ads, honoring actual products";
      if (c === "likeness_consent") return "Obtaining explicit written consent before cloning voice or modifying image likeness";
      if (c === "ai_disclosure") return "Labeling and disclosing heavily modified AI characters and content transparently";
      return "Enhancing human integrity and truth in digital spaces";
    });

    try {
      const response = await fetch("/api/charter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          creatorName: creatorName.trim(),
          creatorType: creatorType.trim() || "Digital Creator",
          commitments: mappedCommitments
        })
      });

      if (!response.ok) {
        throw new Error("Failed to generate charter.");
      }

      const data = await response.json();
      setCharter(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const copyEmbedCode = () => {
    const embedCode = `<!-- Kaabar AI Ethics Hub Compliance Badge -->
<div style="font-family:sans-serif; border:1px solid #10b981; padding:16px; border-radius:12px; background:#0b1311; color:#f3f4f6; max-width:320px; text-align:center;">
  <p style="margin:0 0 8px 0; font-size:10px; color:#d4af37; text-transform:uppercase; letter-spacing:1px; font-weight:bold;">Ethically Verified</p>
  <h4 style="margin:0 0 4px 0; font-size:16px; color:#fff;">${creatorName || "Ethical Creator"}</h4>
  <p style="margin:0 0 12px 0; font-size:12px; color:#9ca3af;">Compliant with Abdelkrim Kaabar's AI Ethics Guidelines</p>
  <div style="font-size:11px; font-weight:bold; color:#10b981; background:rgba(16,185,129,0.1); border-radius:6px; padding:6px 12px; display:inline-block;">BILINGUAL INTEGRITY SIGNED</div>
</div>`;

    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="charter-section" className="py-16 relative">
      <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-emerald-500/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 print:hidden">
          <span className="text-xs font-mono tracking-widest text-brand-gold uppercase block">
            {lang === "ar" ? "عهد الشرف والمصداقية" : "ETHICAL CHARTER BUILDER"}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t.charterTitle}
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            {t.charterSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch print:block">
          {/* Inputs Section */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-emerald-950/10 border border-emerald-900/40 space-y-6 print:hidden">
            <div className="space-y-5">
              <div className="space-y-2 text-start">
                <label className="text-xs font-mono text-brand-gold uppercase font-semibold">
                  {t.charterNameLabel} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={creatorName}
                    onChange={(e) => setCreatorName(e.target.value)}
                    placeholder={lang === "ar" ? "مثال: مؤسسة كعبر للإنتاج" : "e.g., Kaabar Production LLC"}
                    className="w-full p-3.5 pl-4 rounded-xl bg-emerald-950/30 border border-emerald-900/60 focus:border-brand-gold/60 focus:outline-none text-sm text-white placeholder-gray-500 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2 text-start">
                <label className="text-xs font-mono text-brand-gold uppercase font-semibold">
                  {t.charterTypeLabel}
                </label>
                <input
                  type="text"
                  value={creatorType}
                  onChange={(e) => setCreatorType(e.target.value)}
                  placeholder={t.charterTypePlaceholder}
                  className="w-full p-3.5 pl-4 rounded-xl bg-emerald-950/30 border border-emerald-900/60 focus:border-brand-gold/60 focus:outline-none text-sm text-white placeholder-gray-500 transition-all"
                />
              </div>

              {/* Commitments list */}
              <div className="space-y-3 text-start">
                <label className="text-xs font-mono text-brand-gold uppercase font-semibold block">
                  {t.charterCommitmentsLabel}
                </label>
                <div className="space-y-2.5">
                  {/* Item 1 */}
                  <button
                    onClick={() => toggleCommitment("advertising_truth")}
                    className="w-full text-start p-3 rounded-xl border border-emerald-900/40 bg-emerald-950/20 hover:bg-emerald-950/50 flex items-start gap-3 transition-all cursor-pointer"
                  >
                    <div className="text-brand-gold mt-0.5 flex-shrink-0">
                      {commitments.includes("advertising_truth") ? (
                        <CheckSquare className="w-4 h-4" />
                      ) : (
                        <Square className="w-4 h-4" />
                      )}
                    </div>
                    <span className="text-xs text-gray-300 leading-normal">
                      {t.charterCommit1}
                    </span>
                  </button>

                  {/* Item 2 */}
                  <button
                    onClick={() => toggleCommitment("likeness_consent")}
                    className="w-full text-start p-3 rounded-xl border border-emerald-900/40 bg-emerald-950/20 hover:bg-emerald-950/50 flex items-start gap-3 transition-all cursor-pointer"
                  >
                    <div className="text-brand-gold mt-0.5 flex-shrink-0">
                      {commitments.includes("likeness_consent") ? (
                        <CheckSquare className="w-4 h-4" />
                      ) : (
                        <Square className="w-4 h-4" />
                      )}
                    </div>
                    <span className="text-xs text-gray-300 leading-normal">
                      {t.charterCommit2}
                    </span>
                  </button>

                  {/* Item 3 */}
                  <button
                    onClick={() => toggleCommitment("ai_disclosure")}
                    className="w-full text-start p-3 rounded-xl border border-emerald-900/40 bg-emerald-950/20 hover:bg-emerald-950/50 flex items-start gap-3 transition-all cursor-pointer"
                  >
                    <div className="text-brand-gold mt-0.5 flex-shrink-0">
                      {commitments.includes("ai_disclosure") ? (
                        <CheckSquare className="w-4 h-4" />
                      ) : (
                        <Square className="w-4 h-4" />
                      )}
                    </div>
                    <span className="text-xs text-gray-300 leading-normal">
                      {t.charterCommit3}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-4 border-t border-emerald-900/20">
              <button
                disabled={loading || !creatorName.trim()}
                onClick={handleGenerateCharter}
                className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-800 to-emerald-900 hover:from-emerald-700 hover:to-emerald-800 disabled:from-emerald-950 disabled:to-emerald-950 text-white font-medium shadow-md transition-all flex items-center justify-center gap-2 text-xs cursor-pointer border border-emerald-500/10 disabled:border-emerald-900/40"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-brand-gold" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>{t.charterGenerating}</span>
                  </>
                ) : (
                  <>
                    <Award className="w-4 h-4 text-brand-gold" />
                    <span>{t.charterGenerate}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Render Certificate Section */}
          <div className="lg:col-span-7 flex flex-col justify-center print:block">
            <AnimatePresence mode="wait">
              {!charter && !loading && (
                <motion.div
                  key="no-charter"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center p-8 border border-dashed border-emerald-900/40 rounded-3xl bg-emerald-950/5 space-y-3 print:hidden"
                >
                  <div className="p-4 rounded-full bg-emerald-950/30 border border-emerald-900/40 text-emerald-400">
                    <Award className="w-10 h-10 animate-pulse text-brand-gold" />
                  </div>
                  <h4 className="text-white font-bold text-sm sm:text-base">
                    {lang === "ar" ? "ميثاق الشرف الأخلاقي" : "Interactive Ethical Charter"}
                  </h4>
                  <p className="text-gray-400 text-xs max-w-sm">
                    {lang === "ar"
                      ? "اكتب اسمك واختر تعهداتك، وسنقوم بصياغة وثيقة ميثاق شرف ثنائية اللغة متكاملة وذات طابع رسمي ممهورة بختم الالتزام الأخلاقي."
                      : "Type your entity's legal name and sign commitments. We will draft an official bilingual Ethics Charter, featuring security seals and endorsed signature fields."}
                  </p>
                </motion.div>
              )}

              {loading && (
                <motion.div
                  key="loading-charter"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center p-8 border border-emerald-900/30 rounded-3xl bg-emerald-950/20 space-y-4 print:hidden"
                >
                  <div className="relative">
                    <div className="w-14 h-14 rounded-full border-2 border-emerald-900 border-t-brand-gold animate-spin" />
                    <Award className="w-6 h-6 text-brand-gold absolute inset-0 m-auto animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-white font-bold text-sm sm:text-base">
                      {lang === "ar" ? "صياغة الميثاق ثنائي اللغة..." : "Drafting Bilingual Charter..."}
                    </h4>
                    <p className="text-gray-400 text-xs">
                      {lang === "ar" ? "يتم دمج مبادئ عبد الكريم الكعبر وصياغتها رسمياً باسمك" : "Synthesizing customized clauses under the Abdelkrim Kaabar Initiative framework"}
                    </p>
                  </div>
                </motion.div>
              )}

              {charter && !loading && (
                <motion.div
                  key="charter-rendered"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-4 print:space-y-0"
                >
                  {/* Actions Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 print:hidden">
                    <span className="text-xs font-mono text-emerald-300">
                      {lang === "ar" ? "✨ ميثاق جاهز للتوقيع والنشر" : "✨ Charter ready for display"}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handlePrint}
                        className="px-4 py-2 rounded-xl bg-emerald-900/40 hover:bg-emerald-900 text-emerald-100 border border-emerald-800 text-xs flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5 text-brand-gold" />
                        <span>{t.charterPrint}</span>
                      </button>
                      <button
                        onClick={copyEmbedCode}
                        className="px-4 py-2 rounded-xl bg-emerald-950/50 hover:bg-emerald-950 text-emerald-200 border border-emerald-800 text-xs flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        {copied ? (
                          <Check className="w-3.5 h-3.5 text-brand-gold" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-brand-gold" />
                        )}
                        <span>{copied ? t.charterCopied : t.charterCopyBadge}</span>
                      </button>
                    </div>
                  </div>

                  {/* Certificate Print-Ready Outer Box */}
                  <div className="relative p-1 rounded-3xl bg-gradient-to-r from-brand-gold/30 via-emerald-800/20 to-brand-gold/30 border border-brand-gold/40 shadow-2xl backdrop-blur-md overflow-hidden print:border-none print:shadow-none print:bg-white print:p-0">
                    {/* Background guilloche/seal decoration for print vs screen */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-emerald-500/[0.02] border border-emerald-500/[0.04] pointer-events-none flex items-center justify-center print:hidden">
                      <div className="w-[300px] h-[300px] rounded-full border border-dashed border-emerald-500/[0.04]" />
                    </div>

                    <div className="p-6 sm:p-10 rounded-[22px] bg-gradient-to-b from-emerald-950/80 to-emerald-950/90 border border-emerald-900/60 text-center space-y-6 print:border-4 print:border-emerald-900 print:bg-white print:text-black">
                      {/* Logo and Seal header */}
                      <div className="flex items-center justify-between border-b border-emerald-900/30 pb-4 print:border-emerald-200">
                        <div className="text-start space-y-0.5">
                          <span className="text-[10px] font-mono tracking-widest text-brand-gold uppercase block font-bold print:text-emerald-800">
                            Kaabar AI Ethics Hub
                          </span>
                          <span className="text-[9px] font-mono text-gray-400 block print:text-gray-600">
                            BILINGUAL COMPLIANCE CERTIFICATION
                          </span>
                        </div>
                        <div className="w-12 h-12 rounded-xl overflow-hidden border border-brand-gold/30">
                          <img
                            src={ethicsSeal}
                            alt="Compliance Seal"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>

                      {/* Certificate Title */}
                      <div className="space-y-1.5 py-2">
                        <h3 className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-brand-gold tracking-tight uppercase print:text-emerald-900 print:bg-none">
                          {charter.titleEn}
                        </h3>
                        <h3 className="text-lg sm:text-xl font-bold text-brand-gold font-arabic leading-normal print:text-amber-800">
                          {charter.titleAr}
                        </h3>
                      </div>

                      {/* Intro Statement */}
                      <div className="text-xs text-gray-300 leading-relaxed max-w-xl mx-auto space-y-2 border-b border-emerald-900/20 pb-4 print:text-gray-700 print:border-gray-200">
                        <p className="italic">"{charter.introEn}"</p>
                        <p className="font-arabic leading-relaxed font-semibold">« {charter.introAr} »</p>
                      </div>

                      {/* Entity Name block */}
                      <div className="py-4 space-y-1 bg-emerald-950/40 rounded-2xl border border-emerald-900/30 max-w-lg mx-auto print:bg-gray-100 print:border-gray-200">
                        <span className="text-[9px] font-mono text-brand-gold tracking-widest uppercase block print:text-emerald-800">
                          {lang === "ar" ? "يشهد الميثاق بالتزام:" : "Charter Certified For:"}
                        </span>
                        <h4 className="text-2xl font-black text-white tracking-wide uppercase print:text-emerald-900">
                          {creatorName}
                        </h4>
                        <span className="text-xs text-gray-400 block print:text-gray-600">
                          {creatorType || "Digital Pioneer"} • {t.charterSignedOn} {new Date().toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US")}
                        </span>
                      </div>

                      {/* Custom Generated Pledges */}
                      <div className="space-y-4 max-w-2xl mx-auto text-start py-2">
                        {charter.pledges.map((p, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-900/30 space-y-1.5 hover:border-brand-gold/20 transition-all print:bg-transparent print:border-none print:p-0 print:border-b print:border-gray-100"
                          >
                            <div className="flex items-center gap-2 text-brand-gold print:text-emerald-900">
                              <span className="font-mono text-xs font-black">0{idx + 1}.</span>
                              <h5 className="font-bold text-xs sm:text-sm text-emerald-100 print:text-emerald-900 leading-tight">
                                {p.titleEn} / {p.titleAr}
                              </h5>
                            </div>
                            <div className="ps-6 space-y-1 text-gray-300 print:text-gray-700">
                              <p className="text-xs italic leading-relaxed">"{p.textEn}"</p>
                              <p className="text-xs font-arabic leading-relaxed">« {p.textAr} »</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Certificate Footer / Signature fields */}
                      <div className="pt-6 border-t border-emerald-900/30 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center print:border-emerald-200">
                        {/* Digital Verification Signature */}
                        <div className="space-y-1.5 text-center sm:text-start">
                          <span className="text-[9px] font-mono text-gray-400 block uppercase tracking-wider print:text-gray-600">
                            {lang === "ar" ? "توقيع الملتزم المعني" : "Certified Signature"}
                          </span>
                          {/* Dynamically typed signature using beautiful script effect */}
                          <div className="h-10 flex items-center justify-center sm:justify-start px-2 font-serif text-xl sm:text-2xl text-brand-gold tracking-wide italic select-none print:text-emerald-900">
                            {creatorName}
                          </div>
                          <div className="h-0.5 w-32 bg-emerald-900 mx-auto sm:mx-0 print:bg-emerald-800" />
                          <span className="text-[10px] font-mono text-gray-500 block">
                            {creatorType || "Independent Creator"}
                          </span>
                        </div>

                        {/* Endorsement Seal Stamp */}
                        <div className="flex items-center justify-center sm:justify-end gap-3 text-start">
                          <div className="w-12 h-12 rounded-full overflow-hidden border border-brand-gold/40 p-0.5 bg-emerald-950 flex-shrink-0">
                            <img
                              src={ethicsSeal}
                              alt="Initiative Seal"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover rounded-full"
                            />
                          </div>
                          <div className="space-y-0.5 text-xs text-gray-300 font-mono print:text-gray-700">
                            <span className="block text-[9px] text-brand-gold font-bold print:text-emerald-800 uppercase tracking-widest">
                              Endorsed Verification
                            </span>
                            <span className="block text-[10px] font-bold">
                              {t.charterEndorsement}
                            </span>
                            <span className="block text-[9px] text-gray-500">
                              ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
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
