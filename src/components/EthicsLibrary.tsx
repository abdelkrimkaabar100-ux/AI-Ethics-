import { useState, useMemo } from "react";
import { Language } from "../types";
import { locales } from "../locales";
import { libraryItems, categories, LibraryItem } from "../data/ethicsLibrary";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, 
  BookOpen, 
  AlertTriangle, 
  CheckCircle, 
  Scale, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  Palette, 
  Briefcase, 
  Feather, 
  Scale as ScaleIcon, 
  Code, 
  GraduationCap,
  Info
} from "lucide-react";

interface EthicsLibraryProps {
  lang: Language;
}

export default function EthicsLibrary({ lang }: EthicsLibraryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const t = locales[lang];

  // Map categories to modern icons
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "marketing":
        return <Briefcase className="w-4 h-4 text-emerald-400" />;
      case "design":
        return <Palette className="w-4 h-4 text-indigo-400" />;
      case "creative":
        return <Feather className="w-4 h-4 text-sky-400" />;
      case "legal":
        return <ScaleIcon className="w-4 h-4 text-amber-400" />;
      case "software":
        return <Code className="w-4 h-4 text-cyan-400" />;
      case "education":
        return <GraduationCap className="w-4 h-4 text-purple-400" />;
      default:
        return <BookOpen className="w-4 h-4 text-gray-400" />;
    }
  };

  const getCategoryLabel = (category: string) => {
    const found = categories.find(c => c.id === category);
    if (!found) return "";
    return lang === "ar" ? found.labelAr : found.labelEn;
  };

  // Toggle card expansion state
  const toggleExpand = (id: string) => {
    setExpandedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Filter items based on search query and category
  const filteredItems = useMemo(() => {
    return libraryItems.filter(item => {
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      
      const textToSearch = `${item.titleAr} ${item.titleEn} ${item.ruleAr} ${item.ruleEn} ${item.warningAr} ${item.warningEn} ${item.alternativeAr} ${item.alternativeEn} ${item.legalAr} ${item.legalEn}`.toLowerCase();
      const matchesSearch = textToSearch.includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section id="library-section" className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-emerald-950/40 bg-[#060a09]/50">
      {/* Decorative gradient blur background */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header Container */}
      <div className="text-center max-w-3xl mx-auto mb-12 relative z-10 space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-xs font-mono tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
          <span>{lang === "ar" ? "المكتبة الإلكترونية المرجعية" : "Ethical Knowledge Base"}</span>
        </div>
        
        <h2 id="library-heading" className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-100 via-brand-gold to-emerald-200 tracking-tight leading-tight">
          {t.libraryTitle}
        </h2>
        
        <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed">
          {t.librarySubtitle}
        </p>
      </div>

      {/* Search & Category Controls */}
      <div className="relative z-10 max-w-4xl mx-auto mb-10 space-y-6">
        {/* Search Bar */}
        <div className="relative flex items-center bg-emerald-950/20 backdrop-blur-md border border-emerald-900/40 rounded-2xl p-1 shadow-inner group focus-within:border-brand-gold/50 transition-all duration-300">
          <div className="flex items-center justify-center p-3 text-emerald-500 group-focus-within:text-brand-gold transition-colors duration-200">
            <Search className="w-5 h-5" />
          </div>
          <input
            id="ethics-library-search"
            type="text"
            className="w-full bg-transparent border-0 ring-0 outline-none py-3 px-2 text-sm sm:text-base placeholder-gray-500 text-gray-100"
            placeholder={t.librarySearchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery("")}
              className="p-2 text-gray-500 hover:text-gray-300 text-xs font-mono bg-emerald-900/20 rounded-xl transition-colors mx-2"
            >
              {lang === "ar" ? "مسح" : "Clear"}
            </button>
          )}
        </div>

        {/* Category Pills Slider / Grid */}
        <div className="flex flex-wrap items-center justify-center gap-2 pb-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-btn-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all duration-300 flex items-center gap-2 ${
                  isActive 
                    ? "bg-brand-gold/15 border-brand-gold text-brand-gold shadow-[0_0_15px_rgba(212,175,55,0.15)]" 
                    : "bg-emerald-950/10 border-emerald-950/50 text-gray-400 hover:border-emerald-900/60 hover:text-emerald-100"
                }`}
              >
                {cat.id !== "all" && getCategoryIcon(cat.id)}
                <span>{lang === "ar" ? cat.labelAr : cat.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Results Display */}
      <div className="relative z-10 max-w-5xl mx-auto">
        <AnimatePresence mode="popLayout">
          {filteredItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 bg-emerald-950/10 border border-emerald-900/30 rounded-3xl p-8"
            >
              <Info className="w-12 h-12 text-brand-gold/40 mx-auto mb-4" />
              <p className="text-gray-400 text-sm font-mono">{t.libraryNoResults}</p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredItems.map((item, idx) => {
                const isExpanded = !!expandedCards[item.id];
                return (
                  <motion.div
                    key={item.id}
                    layout="position"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.3) }}
                    className={`group bg-gradient-to-b from-emerald-950/20 to-emerald-950/10 border backdrop-blur-md rounded-2xl p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between ${
                      isExpanded 
                        ? "border-brand-gold/40 shadow-[0_10px_30px_rgba(6,10,9,0.5)] bg-emerald-950/30" 
                        : "border-emerald-900/20 hover:border-emerald-900/60"
                    }`}
                  >
                    {/* Item Card Header */}
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-900/50 text-[10px] sm:text-xs font-mono text-gray-400 uppercase">
                          {getCategoryIcon(item.category)}
                          <span>{getCategoryLabel(item.category)}</span>
                        </span>
                        <span className="text-[10px] font-mono text-brand-gold/55">
                          ID: #{item.id}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-emerald-50 bg-gradient-to-l group-hover:text-brand-gold transition-colors duration-200">
                        {lang === "ar" ? item.titleAr : item.titleEn}
                      </h3>
                      
                      {/* Sub-label in alternate language */}
                      <p className="text-xs text-gray-500 font-medium italic mt-1 font-mono">
                        {lang === "ar" ? item.titleEn : item.titleAr}
                      </p>

                      {/* Main compact advice preview */}
                      <p className="text-xs sm:text-sm text-gray-400 mt-4 leading-relaxed line-clamp-2 group-hover:text-gray-300">
                        {lang === "ar" ? item.ruleAr : item.ruleEn}
                      </p>
                    </div>

                    {/* Collapsible Details Content */}
                    <div className="overflow-hidden">
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="mt-6 pt-5 border-t border-emerald-950/80 space-y-5 text-start"
                          >
                            {/* Rule / Advice Detail */}
                            <div className="space-y-1.5">
                              <h4 className="text-xs font-mono text-brand-gold flex items-center gap-1.5 font-semibold">
                                <BookOpen className="w-3.5 h-3.5 text-brand-gold" />
                                <span>{t.libraryRule}</span>
                              </h4>
                              <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed font-medium bg-emerald-900/10 p-3 rounded-xl border border-emerald-900/20">
                                {lang === "ar" ? item.ruleAr : item.ruleEn}
                              </p>
                            </div>

                            {/* Warning / Hazard Detail */}
                            <div className="space-y-1.5">
                              <h4 className="text-xs font-mono text-red-400 flex items-center gap-1.5 font-semibold">
                                <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                                <span>{t.libraryWarning}</span>
                              </h4>
                              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed pl-1">
                                {lang === "ar" ? item.warningAr : item.warningEn}
                              </p>
                            </div>

                            {/* Alternative Solution Detail */}
                            <div className="space-y-1.5">
                              <h4 className="text-xs font-mono text-emerald-400 flex items-center gap-1.5 font-semibold">
                                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                                <span>{t.libraryAlternative}</span>
                              </h4>
                              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed pl-1">
                                {lang === "ar" ? item.alternativeAr : item.alternativeEn}
                              </p>
                            </div>

                            {/* Legal Detail */}
                            <div className="space-y-1.5">
                              <h4 className="text-xs font-mono text-indigo-400 flex items-center gap-1.5 font-semibold">
                                <Scale className="w-3.5 h-3.5 text-indigo-400" />
                                <span>{t.libraryLegal}</span>
                              </h4>
                              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed pl-1">
                                {lang === "ar" ? item.legalAr : item.legalEn}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Expand/Collapse Toggle Button */}
                    <button
                      onClick={() => toggleExpand(item.id)}
                      className={`w-full mt-5 py-2.5 rounded-xl text-xs font-semibold font-mono border flex items-center justify-center gap-2 transition-all duration-300 ${
                        isExpanded 
                          ? "bg-brand-gold/15 border-brand-gold/30 text-brand-gold" 
                          : "bg-emerald-950/20 hover:bg-emerald-900/30 border-emerald-900/10 text-emerald-300 hover:text-white"
                      }`}
                    >
                      {isExpanded ? (
                        <>
                          <span>{lang === "ar" ? "عرض أقل" : "Show Less"}</span>
                          <ChevronUp className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          <span>{lang === "ar" ? "تصفح التفاصيل والأبعاد القانونية" : "View Details & Legal Standing"}</span>
                          <ChevronDown className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.div>
                );
              })}
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
