export interface LibraryItem {
  id: string;
  category: "design" | "legal" | "creative" | "marketing" | "software" | "education";
  titleEn: string;
  titleAr: string;
  ruleEn: string;
  ruleAr: string;
  warningEn: string;
  warningAr: string;
  alternativeEn: string;
  alternativeAr: string;
  legalEn: string;
  legalAr: string;
}

export const categories = [
  { id: "all", labelEn: "All Fields", labelAr: "كل المجالات" },
  { id: "marketing", labelEn: "Marketing & Ads", labelAr: "التسويق والإعلانات" },
  { id: "design", labelEn: "Design & Arts", labelAr: "التصميم والفنون" },
  { id: "creative", labelEn: "Creative Writing", labelAr: "الإبداع والمحتوى" },
  { id: "legal", labelEn: "Legal & Judicial", labelAr: "القضاء والقانون" },
  { id: "software", labelEn: "Software & Tech", labelAr: "البرمجة والتقنية" },
  { id: "education", labelEn: "Education & Research", labelAr: "التعليم والأبحاث" }
];

export const libraryItems: LibraryItem[] = [
  {
    id: "marketing-1",
    category: "marketing",
    titleEn: "Truthful Representation of Products",
    titleAr: "التمثيل الصادق والواقعي للمنتجات",
    ruleEn: "Always use the real physical product as the baseline of any AI-enhanced advertisement.",
    ruleAr: "يجب دائماً استخدام المنتج المادي الحقيقي كقاعدة أساسية لأي إعلان معزز بالذكاء الاصطناعي.",
    warningEn: "Generating entirely fake virtual products with pristine, impossible qualities causes severe client disappointment and breaks trust.",
    warningAr: "إن توليد منتجات وهمية بالكامل بمواصفات خارقة ومستحيلة يؤدي لخذلان شديد للعميل ويهدم الثقة تماماً.",
    alternativeEn: "Film your actual physical product, then use AI to animate the backgrounds or add a truthful AI voiceover outlining accurate details.",
    alternativeAr: "قم بتصوير منتجك الحقيقي أولاً بفيديو، ثم استخدم الذكاء الاصطناعي لتحريك الخلفيات أو إضافة تعليق صوتي يصف ميزاته بصدق وأمانة.",
    legalEn: "Consumer protection laws strictly penalize misleading virtual imagery under fair advertising guidelines.",
    legalAr: "تعاقب قوانين حماية المستهلك بصرامة الصور الافتراضية المضللة بموجب إرشادات الإعلان العادل والنزيه."
  },
  {
    id: "marketing-2",
    category: "marketing",
    titleEn: "Transparent AI Disclosures",
    titleAr: "الإفصاح الشفاف عن تعديلات الذكاء الاصطناعي",
    ruleEn: "Disclose clearly when AI is used to manipulate product behavior, voices, or environments.",
    ruleAr: "الإفصاح بوضوح وجلاء عندما يتم استخدام الذكاء الاصطناعي لتعديل سلوك المنتج، الأصوات، أو البيئات.",
    warningEn: "Hiding the use of synthetic materials to make a product look unnaturally fast, strong, or perfect constitutes consumer deception.",
    warningAr: "إخفاء استخدام المواد الاصطناعية لجعل المنتج يبدو سريعاً أو قوياً أو مثالياً بشكل غير طبيعي يعد خداعاً وتزييفاً للمستهلك.",
    alternativeEn: "Include a clear, visible badge or footnote stating: 'AI Voice/Animation used with authentic product footage.'",
    alternativeAr: "أضف شارة أو ملاحظة واضحة ومقروءة تقول: 'تم استخدام تحريك/صوت ذكاء اصطناعي مع لقطات منتج حقيقية'.",
    legalEn: "FTC and European regulators increasingly mandate explicit labeling of AI-altered media.",
    legalAr: "تفرض الهيئات التنظيمية مثل المفوضية الأوروبية وFTC مؤخراً وضع ملصقات واضحة للمحتوى المعدل بالذكاء الاصطناعي."
  },
  {
    id: "design-1",
    category: "design",
    titleEn: "Original Artwork Integrity & Licensing",
    titleAr: "أمانة الأعمال الفنية واستخدام النماذج المرخصة",
    ruleEn: "Avoid using AI models trained on stolen, uncredited, or copyrighted artistic works without permission.",
    ruleAr: "تجنب استخدام نماذج الذكاء الاصطناعي المدربة على أعمال فنية مسروقة أو محمية بحقوق الملكية دون إذن.",
    warningEn: "Generating art styles that directly replicate active living designers' specific signatures without compensation destroys creative livelihood.",
    warningAr: "توليد أنماط تصميمية تقلد بصورة مباشرة بصمة فنانين أحياء ومصممين نشطين دون تعويضهم يدمر سبل عيشهم الإبداعي.",
    alternativeEn: "Utilize ethical AI generators built on licensed, open-source, or opt-in databases, and credit human inspirations.",
    alternativeAr: "استخدم مولدات ذكاء اصطناعي أخلاقية مبنية على قواعد بيانات مرخصة أو مفتوحة المصدر أو قائمة على خيار الموافقة، مع الإشارة للملهمين البشريين.",
    legalEn: "Intellectual property courts are actively refining rules to penalize unauthorized style plagiarism.",
    legalAr: "تعمل محاكم الملكية الفكرية بنشاط على تطوير وتحديث القوانين للحد من السرقة الأدبية والجمالية غير المصرح بها."
  },
  {
    id: "design-2",
    category: "design",
    titleEn: "Preserving Cultural & Historical Authenticity",
    titleAr: "الحفاظ على الأصالة الثقافية والتاريخية",
    ruleEn: "Verify that AI-generated heritage designs, traditional patterns, and historical symbols are accurate and respectful.",
    ruleAr: "التحقق من أن التصاميم التراثية المولدة بالذكاء الاصطناعي، والأنماط التقليدية، والرموز التاريخية دقيقة ومحترمة.",
    warningEn: "AI models often hallucinate and mix unrelated cultural patterns, leading to offensive representations or cultural erasure.",
    warningAr: "غالباً ما تهلوس نماذج الذكاء الاصطناعي وتخلط بين أنماط ثقافية غير مترابطة، مما يؤدي لتمثيلات مسيئة أو محو الهوية التراثية الأصيلة.",
    alternativeEn: "Provide physical cultural samples to the AI control parameters (like LoRAs) based on verified historic archives.",
    alternativeAr: "قم بتغذية الذكاء الاصطناعي بعينات مرجعية ثقافية دقيقة ومأخوذة من أرشيفات تاريخية معتمدة لضمان الدقة والأصالة.",
    legalEn: "Certain countries protect native traditional designs under indigenous heritage intellectual laws.",
    legalAr: "تحمي دول عديدة التصاميم التقليدية التراثية بموجب قوانين حماية الإرث الثقافي والشعوب الأصيلة."
  },
  {
    id: "legal-1",
    category: "legal",
    titleEn: "Protection of Person Likeness (Deepfakes)",
    titleAr: "حماية الصورة الشخصية والهوية الرقمية (التزييف العميق)",
    ruleEn: "Never modify, swap, or synthesize anyone's face, body, or voice without explicit written consent.",
    ruleAr: "يمنع منعاً باتاً تعديل، تبديل، أو تركيب وجه، جسد أو صوت أي شخص دون موافقته الخطية الصريحة والموثقة.",
    warningEn: "Creating deepfakes—even for good intentions or humor—is a dangerous tool of fabrication that can damage reputation beyond repair.",
    warningAr: "إن صنع التزييف العميق - حتى لو كان بنية حسنة أو لمجرد الضحك والمزاح - هو أداة فبركة خطيرة تدمر السمعة الشخصية وتزيف الوعي العام.",
    alternativeEn: "Always obtain a physical, written and signed release agreement from the individual before any digital modification or voice cloning.",
    alternativeAr: "احصل دائماً على إذن خطي موقع وصريح من الشخص المعني قبل إجراء أي تعديل رقمي أو استنساخ لصوته.",
    legalEn: "A person's image is protected under international rights of publicity and privacy laws. Violators face severe civil and criminal penalties.",
    legalAr: "تعتبر صورة الإنسان واسمه صرحاً محمياً بموجب حقوق الخصوصية والعلانية، ويتعرض المخالفون لعقوبات جنائية ومدنية صارمة."
  },
  {
    id: "legal-2",
    category: "legal",
    titleEn: "Confidentiality & Data Protection in Courts",
    titleAr: "السرية وحماية البيانات الشخصية في المحاكم والقضاء",
    ruleEn: "Never upload sensitive client testimonies, private court cases, or identity data to public AI platforms.",
    ruleAr: "يمنع رفع إفادات الموكلين الحساسة، أو مستندات القضايا الخاصة، أو بيانات الهوية الشخصية إلى منصات الذكاء الاصطناعي العامة.",
    warningEn: "Public AI engines use submitted inputs for retraining, leaking private, legally-bound courtroom material into the public domain.",
    warningAr: "تستخدم محركات الذكاء الاصطناعي العامة المدخلات لإعادة التدريب، مما يتسبب في تسريب مواد سرية ومحمية قانونياً للعلن.",
    alternativeEn: "Analyze cases using locally hosted, offline AI systems or strictly enterprise models with data-exclusion clauses.",
    alternativeAr: "قم بتحليل القضايا والمستندات باستخدام أنظمة ذكاء اصطناعي محلية (موفوعة محلياً دون إنترنت) أو نماذج مؤسسية مغلقة تحذف البيانات فوراً.",
    legalEn: "Attorneys can face disbarment or major legal liabilities for violating attorney-client confidentiality rules via unauthorized cloud uploads.",
    legalAr: "قد يواجه المحامون شطب العضوية والمساءلة القانونية الجسيمة لمخالفتهم سرية المحاماة والعلاقة مع الموكل عند رفع ملفاتهم لسحابة عامة."
  },
  {
    id: "creative-1",
    category: "creative",
    titleEn: "Authorship & Honest AI Assistance Disclosure",
    titleAr: "الأمانة الأدبية والإفصاح عن المساعدة التقنية",
    ruleEn: "Distinguish clearly between human-authored text, AI-assisted work, and purely synthetic outputs.",
    ruleAr: "التمييز بوضوح بين النصوص المكتوبة بأقلام بشرية، والأعمال المدعومة بالتقنية، والمخرجات المصطنعة بالكامل.",
    warningEn: "Passing off 100% AI-generated stories, poetry, or articles as your own personal raw genius is academic and literary dishonesty.",
    warningAr: "إن تقديم القصص أو الأشعار أو المقالات المولدة بالذكاء الاصطناعي بالكامل على أنها نتاج عبقريتك الشخصية هو تزييف أدبي مكشوف.",
    alternativeEn: "Use AI to brainstorm structures, outlines, and correct grammar, while doing the core emotional and literary writing yourself.",
    alternativeAr: "استخدم الذكاء الاصطناعي للعصف الذهني، تحسين القواعد، وهيكلة الأفكار، بينما تتولى بنفسك كتابة المحتوى الفعلي وصب مشاعرك فيه.",
    legalEn: "Purely AI-generated text cannot be copyrighted in many major jurisdictions, including the US Copyright Office.",
    legalAr: "لا يمكن حماية المواد المولدة بالكامل بواسطة الذكاء الاصطناعي بحقوق الطبع والنشر في معظم الدول الكبرى لعدم وجود عنصر بشري صانع."
  },
  {
    id: "creative-2",
    category: "creative",
    titleEn: "Ethical Depiction of Real Events",
    titleAr: "التمثيل الأخلاقي للأحداث الحقيقية",
    ruleEn: "Do not use AI to construct fictional visuals or dramatizations of sensitive real-world historical news events.",
    ruleAr: "تجنب استخدام الذكاء الاصطناعي لتوليد صور خيالية أو تزييف أحداث حقيقية حساسة أو أخبار تاريخية حاسمة.",
    warningEn: "Synthesizing fake photojournalism of conflict zones, natural disasters, or protests fuels global disinformation crises.",
    warningAr: "توليد لقطات صحفية مزيفة لمناطق الصراعات، الكوارث الطبيعية، أو الاحتجاجات يغذي أزمات التزييف الإعلامي ويزعزع استقرار المجتمعات.",
    alternativeEn: "Use verified physical photography to represent historical reality, and apply AI purely for visual restoration or translation.",
    alternativeAr: "اعتمد على الصور والوثائق المادية المعتمدة للتعبير عن الواقع التاريخي، ووظف التقنية فقط لترميم جودة الصور أو للترجمة بصدق.",
    legalEn: "Publishing synthetic representations of real news events can lead to severe libel, defamation, and malicious propaganda lawsuits.",
    legalAr: "قد يؤدي نشر تمثيلات وهمية للأخبار والأحداث الحقيقية إلى قضايا التشهير والافتراء والمساءلة القانونية بنشر أخبار كاذبة ومضللة."
  },
  {
    id: "software-1",
    category: "software",
    titleEn: "Avoiding AI Code Plagiarism & Attribution",
    titleAr: "تجنب انتحال الأكواد البرمجية بالذكاء الاصطناعي",
    ruleEn: "Verify the open-source licensing constraints of code blocks suggested by AI autocomplete engines.",
    ruleAr: "التحقق من شروط التراخيص مفتوحة المصدر للأكواد البرمجية التي تقترحها محركات الذكاء الاصطناعي التوليدي.",
    warningEn: "Using AI-suggested code blocks that contain proprietary or GPL-licensed algorithms in closed-source commercial apps is a violation of licensing rules.",
    warningAr: "إن استخدام أكواد برمجية يقترحها المساعد الذكي تحتوي على خوارزميات محمية برخص تجارية أو رخص GPL في تطبيقات مغلقة المصدر هو انتهاك صريح.",
    alternativeEn: "Ensure your IDE assistance operates with compliance filtering turned ON, and cross-reference complex functions against public registries.",
    alternativeAr: "تأكد من تشغيل مرشحات حماية الملكية في مساعدك البرمجي، وقم بمطابقة الدوال المعقدة مع السجلات المفتوحة لتوثيقها بشكل لائق.",
    legalEn: "Major corporations are facing high-stakes class-action lawsuits over copilot systems replicating licensed code without attribution.",
    legalAr: "تواجه شركات تقنية كبرى دعاوى قضائية جماعية ضخمة بسبب نسخ أنظمة المساعدة البرمجية لأكواد مرخصة دون ذكر أصحابها."
  },
  {
    id: "software-2",
    category: "software",
    titleEn: "Preventing Bias & Safeguarding Accessibility",
    titleAr: "منع الانحياز وضمان إتاحة الوصول للجميع",
    ruleEn: "Audit AI systems regularly to ensure decision-making pipelines do not discriminate based on race, gender, or disability.",
    ruleAr: "مراجعة وفحص أنظمة الذكاء الاصطناعي بانتظام للتأكد من خلو خوارزميات اتخاذ القرار من التمييز المبني على العرق، الجنس، أو الاحتياجات الخاصة.",
    warningEn: "Deploying automated hiring, scoring, or sorting AI without validation naturally perpetuates historic biases embedded in training data.",
    warningAr: "إن توظيف أدوات الفرز والتقييم الآلية دون تدقيق مستمر يرسخ الانحيازات التاريخية الموجودة مسبقاً في بيانات التدريب.",
    alternativeEn: "Implement diverse human auditing teams, diverse training datasets, and maintain fallback manual evaluation interfaces.",
    alternativeAr: "احرص على تنوع فرق التدقيق البشري، وتنوع عينات البيانات، مع الاحتفاظ بآلية تقييم بشرية بديلة لموازنة القرارات الخاطئة.",
    legalEn: "Discrimination via algorithms violates anti-bias constitutional laws in several international jurisdictions.",
    legalAr: "يخالف التمييز الخوارزمي القوانين الدستورية المناهضة للتحيز والتمييز في العديد من الأنظمة القانونية الدولية."
  },
  {
    id: "education-1",
    category: "education",
    titleEn: "Academic Honesty & Independent Learning",
    titleAr: "الأمانة الأكاديمية والتعلم الذاتي المستقل",
    ruleEn: "Use generative AI as a personalized tutor to explain complex subjects, rather than a machine to write assignments.",
    ruleAr: "استخدام الذكاء الاصطناعي كمعلم خاص لشرح المفاهيم المعقدة، وليس كآلة لكتابة الواجبات والبحوث بالنيابة عنك.",
    warningEn: "Submitting fully synthesized essays, homework, or theses compromises your true learning process and ruins academic integrity.",
    warningAr: "تسليم الأبحاث والواجبات المنزلية المولدة كلياً بالذكاء الاصطناعي يعطل عملية الفهم الحقيقي لديك ويهدم مصداقيتك الأكاديمية.",
    alternativeEn: "Ask the AI: 'Explain this quantum physics concept to a 10-year-old', then write your paper in your own unique voice and research findings.",
    alternativeAr: "اسأل الذكاء الاصطناعي: 'اشرح لي هذا المفهوم المعقد كأنني طفل في العاشرة'، ثم اكتب بحثك بأسلوبك الخاص وبناءً على فهمك الحقيقي.",
    legalEn: "Schools and universities are implementing strict AI detection frameworks and behavioral integrity honor codes.",
    legalAr: "تطبق المدارس والجامعات مدونات شرف صارمة للكشف عن الاستخدام غير المصرح به للذكاء الاصطناعي التوليدي وإلغاء الدرجات."
  }
];
