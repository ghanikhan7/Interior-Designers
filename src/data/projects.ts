export type ProjectCategory =
  | "villas"
  | "apartments"
  | "homes"
  | "offices"
  | "commercial";

export interface MaterialSwatch {
  color: string;
  en: string;
  ar: string;
}

export interface ProjectItem {
  slug: string;
  category: ProjectCategory;
  featured?: boolean;
  heroImage: string;
  gallery: string[];
  year: string;
  area: {
    en: string;
    ar: string;
  };
  materials: MaterialSwatch[];
  en: {
    title: string;
    subtitle: string;
    location: string;
    scope: string;
    summary: string;
    narrative: string[];
  };
  ar: {
    title: string;
    subtitle: string;
    location: string;
    scope: string;
    summary: string;
    narrative: string[];
  };
}

export const projectsData: ProjectItem[] = [
  {
    slug: "villa-solaris-dune",
    category: "villas",
    featured: true,
    heroImage: "/images/villa-hero.jpg",
    gallery: [
      "/images/villa-hero.jpg",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85",
    ],
    year: "2026",
    area: { en: "1,180 m²", ar: "١٬١٨٠ م²" },
    materials: [
      { color: "#DFD5C5", en: "Honed Roman Travertine", ar: "ترافرتين روماني مصقول" },
      { color: "#5A4332", en: "Oiled American Walnut", ar: "خشب جوز أمريكي مزيت" },
      { color: "#2A2825", en: "Charcoal Bronze Steel", ar: "فولاذ فحمي وبرونز" },
      { color: "#F2ECE1", en: "Belgian Ivory Bouclé", ar: "بوكليه بلجيكي عاجي" },
    ],
    en: {
      title: "Villa Solaris Dune",
      subtitle: "Double-height desert sanctuary in stone & bronze",
      location: "Emirates Hills · Concept Demo",
      scope: "Full Interior Architecture, Custom Millwork & FF&E",
      summary:
        "A serene double-height private villa composed around bookmatched amber-veined marble, soaring timber ceilings, and effortless indoor-outdoor horizon views.",
      narrative: [
        "Conceived as a calm architectural retreat from the surrounding desert glare, Villa Solaris Dune pairs expansive glass facades with deeply tactile natural stone and warm timber ceilings.",
        "The main double-height salon centres on a dramatic floor-to-ceiling marble monolith balanced by a low-slung two-tone leather and ivory linen sectional sofa, encouraging relaxed conversation while framing views of the courtyard pool.",
        "Every transition—from the floating glass balustrade staircase to the recessed walnut shelving niches—was detailed to keep sightlines uncluttered and serene.",
      ],
    },
    ar: {
      title: "فيلا سولاريس ديون",
      subtitle: "ملاذ صحراوي مزدوج الارتفاع من الحجر والبرونز",
      location: "تلال الإمارات · مشروع مفاهيمي تجريبي",
      scope: "عمارة داخلية شاملة، نجارة مخصصة وتأثيث كامل",
      summary:
        "فيلا خاصة هادئة بارتفاع مزدوج تتكامل فيها ألواح الرخام الطبيعي ذات العروق الدافئة مع الأسقف الخشبية والإطلالات المفتوحة على الفناء.",
      narrative: [
        "صُممت فيلا سولاريس ديون كملاذ معماري هادئ يوازن بين الواجهات الزجاجية الممتدة والدفء العميق للحجر الطبيعي والأسقف الخشبية.",
        "يتوسط الصالون الرئيسي جدار رخامي مهيب يمتد من الأرضية حتى السقف، وتقابله جلسة منخفضة من الجلد الدافئ والكتان العاجي، لتأطير الإطلالة البانورامية على المسبح.",
        "صيغت كل تفصيلة—من الدرج الزجاجي العائم إلى الأرفف المدمجة من خشب الجوز—للحفاظ على نقاء خطوط الرؤية وسكينة المكان.",
      ],
    },
  },
  {
    slug: "maison-ivoire-penthouse",
    category: "apartments",
    featured: true,
    heroImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85",
    ],
    year: "2026",
    area: { en: "460 m²", ar: "٤٦٠ م²" },
    materials: [
      { color: "#EFE8DC", en: "Mineral Limewash Plaster", ar: "طلاء جيري معدني" },
      { color: "#C8B69E", en: "Sandstone Limestone", ar: "حجر جيري رملي" },
      { color: "#6E523D", en: "Smoked Oak Parquet", ar: "باركيه بلوط مدخن" },
      { color: "#A88452", en: "Brushed Champagne Bronze", ar: "برونز شامبين مصقول" },
    ],
    en: {
      title: "Maison Ivoire Penthouse",
      subtitle: "Sky-high Parisian calm meets warm desert minimalism",
      location: "Downtown Dubai · Concept Demo",
      scope: "Spatial Reconfiguration, Bespoke Furniture & Styling",
      summary:
        "An elevated sky residence enveloped in hand-trowelled ivory limewash, organic curved seating, and concealed architectural lighting.",
      narrative: [
        "Perched above the skyline, Maison Ivoire transforms a conventional high-rise floorplate into a fluid gallery of light, shadow, and gentle curves.",
        "Softly rounded partitions replace sharp corners, guiding movement effortlessly from the travertine foyer into an expansive living and dining pavilion.",
        "Custom upholstery in raw ivory linen and bouclé anchors the room, complemented by patinated bronze pendants that glow warmly after dusk.",
      ],
    },
    ar: {
      title: "بنتهاوس ميزون إيفوار",
      subtitle: "هدوء باريسي مرتفع يلتقي ببساطة الصحراء الدافئة",
      location: "وسط مدينة دبي · مشروع مفاهيمي تجريبي",
      scope: "إعادة توزيع الفراغات، أثاث مخصص وتنسيق داخلي",
      summary:
        "مسكن علوي مغلّف بالطلاء الجيري العاجي المنفّذ يدوياً، مع جلسات منحنية عضوية وإضاءة معمارية مخفية.",
      narrative: [
        "يعيد بنتهاوس ميزون إيفوار تشكيل مخطط شقة مرتفعة ليحولها إلى معرض انسيابي للضوء والظل والخطوط المنحنية الهادئة.",
        "تستبدل القواطع المنحنية الزوايا الحادة لتوجيه الحركة بسلاسة من مدخل الترافرتين إلى جناح المعيشة والطعام المفتوح.",
        "تضفي المفروشات المصممة من الكتان العاجي والبوكليه طابعاً دافئاً تكتمل معه الإضاءة البرونزية المعتّقة عند المساء.",
      ],
    },
  },
  {
    slug: "al-noor-modern-residence",
    category: "homes",
    featured: true,
    heroImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    ],
    year: "2025",
    area: { en: "620 m²", ar: "٦٢٠ م²" },
    materials: [
      { color: "#DDD2C2", en: "Beige Microcement", ar: "مايكروسمنت بيج دافئ" },
      { color: "#4E3A2B", en: "Fluted Walnut Joinery", ar: "نجارة جوز مضلّع" },
      { color: "#F7F3EC", en: "Matte Silk Lacquer", ar: "طلاء حريري مطفي" },
      { color: "#1C1B19", en: "Honed Basalt Accents", ar: "لمسات بازلت مصقول" },
    ],
    en: {
      title: "Al-Noor Modern Residence",
      subtitle: "Architectural family home with monolithic stone kitchen",
      location: "Riyadh · Concept Demo",
      scope: "Full Interior Design, Kitchen Architecture & Lighting",
      summary:
        "A contemporary family residence structured around a sculptural show kitchen, seamless indoor-outdoor thresholds, and warm acoustic timber.",
      narrative: [
        "Designed for contemporary family living and effortless hosting, Al-Noor Modern Residence balances quiet minimalism with deeply functional hidden storage.",
        "At its centre stands a monolithic honed travertine kitchen island paired with full-height fluted walnut pocket cabinetry that conceals working appliances when entertaining.",
        "Natural daylight filters through full-height glazing onto seamless limestone floors, creating a calm canvas that shifts gracefully across the day.",
      ],
    },
    ar: {
      title: "منزل النور العصري",
      subtitle: "منزل عائلي معماري يتوسطه مطبخ حجري منحوت",
      location: "الرياض · مشروع مفاهيمي تجريبي",
      scope: "تصميم داخلي شامل، عمارة المطبخ وتصميم الإضاءة",
      summary:
        "منزل عائلي معاصر يتمحور حول مطبخ عرض نحتي، وعتبات مفتوحة على الحديقة، وتجاليد خشبية دافئة.",
      narrative: [
        "صُمم منزل النور العصري ليجمع بين بساطة العمارة الحديثة والوظيفة العائلية اليومية من خلال حلول تخزين مخفية ومدروسة.",
        "يتصدر الفراغ جزيرة مطبخ مصمتة من الترافرتين المصقول، محاطة بخزائن كاملة الارتفاع من خشب الجوز المضلّع تخفي الأجهزة أثناء استقبال الضيوف.",
        "ينساب ضوء النهار عبر الواجهات الزجاجية الطويلة فوق أرضيات الحجر الجيري، ليخلق لوحة هادئة تتبدل أجواؤها على مدار اليوم.",
      ],
    },
  },
  {
    slug: "atelier-sable-executive-hq",
    category: "offices",
    featured: true,
    heroImage:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    ],
    year: "2026",
    area: { en: "740 m²", ar: "٧٤٠ م²" },
    materials: [
      { color: "#523C2C", en: "Satin Walnut Paneling", ar: "ألواح جوز ساتان" },
      { color: "#D7C9B6", en: "Acoustic Felt & Limestone", ar: "لباد صوتي وحجر جيري" },
      { color: "#262422", en: "Bronze-Anodized Framing", ar: "إطارات برونزية مؤكسدة" },
      { color: "#9C7B53", en: "Saddle Cognac Leather", ar: "جلد طبيعي بلون الكونياك" },
    ],
    en: {
      title: "Sable Private Office HQ",
      subtitle: "Calm architectural headquarters for an investment house",
      location: "DIFC Dubai · Concept Demo",
      scope: "Executive Interiors, Boardrooms & Custom Desks",
      summary:
        "A refined private office suite replacing corporate sterility with hospitality-grade walnut millwork, bronze-framed acoustic glazing, and warm daylight.",
      narrative: [
        "Sable Private Office HQ reimagines executive workspace design through the lens of quiet residential hospitality.",
        "Bronze-anodized acoustic glass partitions preserve visual openness and natural daylight while delivering whisper-quiet confidentiality in boardrooms and private suites.",
        "Custom sculptural walnut desks, saddle leather seating, and linear recessed lighting cultivate focus, poise, and understated authority.",
      ],
    },
    ar: {
      title: "مقر سابل للمكاتب التنفيذية",
      subtitle: "مقر معماري هادئ لدار استثمارية خاصة",
      location: "مركز دبي المالي العالمي · مشروع مفاهيمي تجريبي",
      scope: "تصميم المكاتب التنفيذية، قاعات الاجتماعات والأثاث الخاص",
      summary:
        "جناح مكتبي تنفيذي راقٍ يستبدل الطابع المؤسسي البارد بنجارة الجوز الدافئة، والزجاج الصوتي المؤطّر بالبرونز، والإضاءة الطبيعية.",
      narrative: [
        "يعيد مقر سابل صياغة بيئة العمل التنفيذية بروح الضيافة السكنية الهادئة والرصانة المعمارية.",
        "تحافظ القواطع الزجاجية العازلة للصوت والمؤطّرة بالبرونز على الانفتاح البصري وضوء النهار مع توفير خصوصية تامة في قاعات الاجتماعات.",
        "تتكامل المكاتب المنحوتة من خشب الجوز مع المقاعد الجلدية والإضاءة الخطية المخفية لتوفير بيئة تعزز التركيز والهيبة الهادئة.",
      ],
    },
  },
  {
    slug: "maison-terracotta-bistro",
    category: "commercial",
    featured: false,
    heroImage:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
    ],
    year: "2025",
    area: { en: "380 m²", ar: "٣٨٠ م²" },
    materials: [
      { color: "#D4C2AA", en: "Textured Sand Plaster", ar: "جص رملي ذو ملمس طبيعي" },
      { color: "#4A3526", en: "Dark Smoked Walnut", ar: "خشب جوز داكن مدخن" },
      { color: "#B08D57", en: "Aged Patinated Brass", ar: "نحاس معتّق" },
      { color: "#23211F", en: "Charcoal Stone Terrazzo", ar: "تيرازو حجري فحمي" },
    ],
    en: {
      title: "Olea Fine Dining",
      subtitle: "Intimate architectural restaurant in plaster & patinated brass",
      location: "Doha · Concept Demo",
      scope: "Hospitality Interior Architecture, Bar & Lighting",
      summary:
        "An atmospheric fine-dining destination sculpted with soft sand-plaster arches, curved walnut banquettes, and warm candlelit bronze fixtures.",
      narrative: [
        "Olea Fine Dining was envisioned as an intimate nocturnal sanctuary where gastronomy and tactile architecture converse.",
        "Monolithic plaster arches frame banquette alcoves upholstered in warm taupe wool, while acoustic timber ceiling baffles ensure hushed, comfortable conversation even at full capacity.",
        "Custom aged-brass pendants cast pools of warm 2400K light across honed travertine tables, creating effortless theatricality.",
      ],
    },
    ar: {
      title: "مطعم أوليا للضيافة الفاخرة",
      subtitle: "مطعم معماري حميم من الجص الرملي والنحاس المعتّق",
      location: "الدوحة · مشروع مفاهيمي تجريبي",
      scope: "عمارة الضيافة الداخلية، تصميم البار والإضاءة",
      summary:
        "وجهة طعام فاخرة منحوتة بأقواس من الجص الرملي الدافئ، ومقاعد منحنية من خشب الجوز، ووحدات إضاءة برونزية حميمية.",
      narrative: [
        "صُمم مطعم أوليا كملاذ مسائي حميم يلتقي فيه فن الطهي مع العمارة الملموسة والدافئة.",
        "تؤطّر الأقواس الجصية جلسات مريحة منجّدة بصوف دافئ، بينما تضمن العوارض الخشبية في السقف راحة صوتية مثالية في أوقات الذروة.",
        "تنسكب الإضاءة الدافئة من الثريات النحاسية المعتّقة فوق طاولات الترافرتين المصقول لتمنح المكان سحراً هادئاً.",
      ],
    },
  },
  {
    slug: "palm-cove-sanctuary-villa",
    category: "villas",
    featured: false,
    heroImage:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
      "/images/villa-hero.jpg",
    ],
    year: "2025",
    area: { en: "940 m²", ar: "٩٤٠ م²" },
    materials: [
      { color: "#F4EFE6", en: "Warm Ivory Linen", ar: "كتان عاجي دافئ" },
      { color: "#CBB89D", en: "Brushed Sandstone", ar: "حجر رملي مصقول" },
      { color: "#684F3B", en: "Natural Teak & Walnut", ar: "خشب ساج وجوز طبيعي" },
      { color: "#322F2C", en: "Matte Charcoal Stone", ar: "حجر فحمي مطفي" },
    ],
    en: {
      title: "Palm Cove Sanctuary Villa",
      subtitle: "Coastal luxury villa with restorative linen suites",
      location: "Palm Jumeirah · Concept Demo",
      scope: "Master Suites, Spa Baths & Bespoke Styling",
      summary:
        "A serene waterfront villa celebrating breezy coastal light, raw sand-toned limestone, custom fluted timber suites, and spa-calibre stone bathrooms.",
      narrative: [
        "Set along a quiet shoreline, Palm Cove Sanctuary Villa distills coastal luxury into a hushed palette of ivory, sun-warmed sand, and oiled walnut.",
        "The primary bedroom suite opens directly onto a shaded stone terrace, anchored by a bespoke architectural headboard wall and floating alabaster pendants.",
        "Every textile—from sheer Belgian linen drapery to hand-loomed wool carpets—was chosen to soften sea light and invite unhurried rest.",
      ],
    },
    ar: {
      title: "فيلا بالم كوف الساحلية",
      subtitle: "فيلا شاطئية فاخرة بأجنحة من الكتان والحجر الطبيعي",
      location: "نخلة جميرا · مشروع مفاهيمي تجريبي",
      scope: "تصميم الأجنحة الرئيسية، حمامات السبا والتنسيق الخاص",
      summary:
        "فيلا ساحلية هادئة تحتفي بضوء البحر الناعم، والحجر الجيري الرملي، وأجنحة النوم المكسوة بالخشب المضلّع وحمامات السبا الحجرية.",
      narrative: [
        "تختزل فيلا بالم كوف الفخامة الساحلية في لوحة هادئة من العاجي والرملي الدافئ وخشب الجوز المزيت.",
        "يفتح الجناح الرئيسي مباشرة على شرفة حجرية مظلّلة، ويتوسطه جدار خلفي معماري مخصص مع وحدات إضاءة من الألاباستر.",
        "اختيرت كل المنسوجات—من ستائر الكتان البلجيكي الشفاف إلى السجاد الصوفي اليدوي—لتنعيم ضوء الشمس ومنح المكان سكينة تامة.",
      ],
    },
  },
];
