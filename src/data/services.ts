export type ServiceGroup = "residential" | "commercial" | "specialized";

export interface ServiceItem {
  id: string;
  number: string;
  group: ServiceGroup;
  image: string;
  en: {
    title: string;
    subtitle: string;
    description: string;
    deliverables: string[];
  };
  ar: {
    title: string;
    subtitle: string;
    description: string;
    deliverables: string[];
  };
}

export const servicesData: ServiceItem[] = [
  {
    id: "residential-interior-design",
    number: "01",
    group: "residential",
    image: "/images/villa-hero.jpg",
    en: {
      title: "Residential Interior Design",
      subtitle: "Private villas, estates & turnkey sanctuaries",
      description:
        "Comprehensive interior architecture for private residences—harmonizing architectural volumes, bespoke stone cladding, lighting scenes, and tactile furnishings into serene everyday living.",
      deliverables: [
        "Full architectural layout & zoning",
        "Material & stone specification book",
        "3D spatial walkthroughs & lighting design",
        "Turnkey site supervision & handover",
      ],
    },
    ar: {
      title: "التصميم الداخلي السكني",
      subtitle: "فلل خاصة وملاذات سكنية متكاملة",
      description:
        "عمارة داخلية شاملة للمساكن الخاصة تجمع بين النسب المعمارية الراقية، وتكسيات الحجر الطبيعي، ومشاهد الإضاءة، والأثاث المصمم خصيصاً لراحة يومية هادئة.",
      deliverables: [
        "التخطيط المعماري وتوزيع الفراغات",
        "كتيب توصيف الخامات والأحجار الطبيعية",
        "نماذج ثلاثية الأبعاد وتصميم الإضاءة",
        "إشراف ميداني وتسليم متكامل",
      ],
    },
  },
  {
    id: "commercial-interior-design",
    number: "02",
    group: "commercial",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85",
    en: {
      title: "Commercial Interior Design",
      subtitle: "Hospitality, flagship retail & destination spaces",
      description:
        "Brand-defining spatial environments for fine-dining restaurants, boutique hotels, galleries, and luxury showrooms engineered for acoustic comfort and unforgettable atmosphere.",
      deliverables: [
        "Spatial brand narrative & guest journey",
        "Acoustic & architectural lighting strategy",
        "Bespoke bar, reception & display millwork",
        "Code-compliant technical packages",
      ],
    },
    ar: {
      title: "التصميم الداخلي التجاري",
      subtitle: "الضيافة، المعارض الفاخرة والوجهات التجارية",
      description:
        "بيئات مكانية تعكس هوية العلامة التجارية للمطاعم الفاخرة، الفنادق البوتيك، وصالات العرض الراقية، مصممة لراحة صوتية وأجواء لا تُنسى.",
      deliverables: [
        "صياغة تجربة الضيف وهوية المكان",
        "استراتيجية الصوتيات والإضاءة المعمارية",
        "تصميم مخصص للاستقبال والبار والعرض",
        "مخططات تنفيذية مطابقة للمعايير",
      ],
    },
  },
  {
    id: "living-room-design",
    number: "03",
    group: "residential",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    en: {
      title: "Living Room Design",
      subtitle: "Sculptural lounges, majlis & social salons",
      description:
        "The emotional heart of the home—composed with tailored curved seating, monolithic stone hearths, custom fluted walnut joinery, and layered ambient illumination.",
      deliverables: [
        "Conversation-first seating architecture",
        "Custom fireplace & feature wall detailing",
        "Curated rugs, drapery & art placement",
        "Day-to-evening lighting choreography",
      ],
    },
    ar: {
      title: "تصميم غرف المعيشة والمجالس",
      subtitle: "صالات نحتية ومجالس استقبال فاخرة",
      description:
        "القلب النابض للمنزل، يُصاغ بجلسات منحنية مخصصة، ومدافئ حجرية منحوتة، وتجاليد خشب الجوز المضلّع، وإضاءة متدرجة تمنح المكان فخامة دافئة.",
      deliverables: [
        "هندسة توزيع الجلسات بروح اجتماعية راقية",
        "تفاصيل مخصصة للمدفأة والجدران المميزة",
        "تنسيق السجاد والستائر والأعمال الفنية",
        "مشاهد إضاءة متكيفة بين النهار والمساء",
      ],
    },
  },
  {
    id: "bedroom-design",
    number: "04",
    group: "residential",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85",
    en: {
      title: "Bedroom Design",
      subtitle: "Restorative master suites & dressing sanctuaries",
      description:
        "Hushed, restorative suites layered in natural linen, warm limewash plaster, acoustic timber headboards, concealed wardrobes, and soft warm-dimming bedside lighting.",
      deliverables: [
        "Bespoke upholstered & timber headboard walls",
        "Walk-in dressing room & wardrobe joinery",
        "Blackout drapery & acoustic softness",
        "Spa-inspired ensuite integration",
      ],
    },
    ar: {
      title: "تصميم غرف النوم والأجنحة",
      subtitle: "أجنحة رئيسية هادئة وغرف ملابس فاخرة",
      description:
        "أجنحة مصممة للسكينة والراحة، تجمع بين الكتان الطبيعي والطلاء الجيري الدافئ، وخلفيات خشبية ممتصة للصوت، وخزائن مخفية، وإضاءة مسائية ناعمة.",
      deliverables: [
        "جدران خلفية مخصصة من الخشب والتنجيد",
        "تصميم غرف الملابس والخزائن المدمجة",
        "حلول ستائر التعتيم والراحة الصوتية",
        "تكامل سلس مع الحمام الخاص بأسلوب السبا",
      ],
    },
  },
  {
    id: "kitchen-design",
    number: "05",
    group: "residential",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
    en: {
      title: "Kitchen Design",
      subtitle: "Architectural culinary spaces & stone islands",
      description:
        "Sculptural show kitchens and high-performance preparation kitchens uniting monolithic travertine islands, pocket-door walnut cabinetry, and integrated luxury appliances.",
      deliverables: [
        "Ergonomic culinary workflow planning",
        "Monolithic stone island & backsplash fabrication",
        "Concealed appliances & pocket cabinetry",
        "Under-cabinet & linear task lighting",
      ],
    },
    ar: {
      title: "تصميم المطابخ",
      subtitle: "مطابخ معمارية وجزر حجرية منحوتة",
      description:
        "مطابخ عرض نحتية ومطابخ تحضير عالية الكفاءة تجمع بين جزر الترافرتين المصمتة، وخزائن خشب الجوز المخفية، والأجهزة المدمجة بأعلى معايير الدقة.",
      deliverables: [
        "تخطيط هندسي مريح لحركة الطهي",
        "تصنيع جزر حجرية وأسطح طبيعية متصلة",
        "إخفاء الأجهزة ونظام الأبواب المنزلقة",
        "إضاءة عمل خطية ومخفية دقيقة",
      ],
    },
  },
  {
    id: "office-interiors",
    number: "06",
    group: "commercial",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
    en: {
      title: "Office Interiors",
      subtitle: "Executive suites, boardrooms & private studios",
      description:
        "Elevated work environments that embody leadership and clarity—balancing acoustic privacy, natural daylight, bespoke walnut desks, and refined client hospitality zones.",
      deliverables: [
        "Executive suite & boardroom architecture",
        "Acoustic glass & timber partition systems",
        "Integrated AV, power & lighting infrastructure",
        "Client lounge & reception styling",
      ],
    },
    ar: {
      title: "تصميم المكاتب وبيئات العمل",
      subtitle: "مكاتب تنفيذية، قاعات اجتماعات واستوديوهات خاصة",
      description:
        "بيئات عمل راقية تعبّر عن القيادة والوضوح، توازن بين الخصوصية الصوتية، والضوء الطبيعي، والمكاتب الخشبية المصممة خصيصاً، وصالات استقبال الضيوف.",
      deliverables: [
        "عمارة المكاتب التنفيذية وقاعات الاجتماعات",
        "أنظمة قواطع زجاجية وخشبية عازلة للصوت",
        "دمج الأنظمة السمعية والبصرية والإضاءة",
        "تنسيق صالات الاستقبال والضيافة",
      ],
    },
  },
  {
    id: "space-planning",
    number: "07",
    group: "specialized",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    en: {
      title: "Space Planning",
      subtitle: "Architectural zoning, circulation & proportion",
      description:
        "Precision spatial re-engineering that maximizes daylight penetration, sightlines, privacy gradients, and functional storage before a single finish is selected.",
      deliverables: [
        "Multiple spatial configuration studies",
        "Sightline, daylight & circulation analysis",
        "Furniture scale & ergonomic layout plans",
        "MEP & ceiling coordination blueprints",
      ],
    },
    ar: {
      title: "التخطيط الفراغي",
      subtitle: "توزيع المساحات، مسارات الحركة والنسب المعمارية",
      description:
        "إعادة هندسة دقيقة للفراغات لتعظيم دخول الضوء الطبيعي، وتحسين خطوط الرؤية، وتدرج الخصوصية، وحلول التخزين قبل اختيار أي تشطيبات.",
      deliverables: [
        "دراسات متعددة لتوزيع الفراغات",
        "تحليل خطوط الرؤية والإضاءة الطبيعية والحركة",
        "مخططات مقاسات الأثاث والتوازن الوظيفي",
        "تنسيق مخططات الأسقف والخدمات الهندسية",
      ],
    },
  },
  {
    id: "renovation-remodelling",
    number: "08",
    group: "specialized",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
    en: {
      title: "Renovation & Remodelling",
      subtitle: "Architectural transformation of existing properties",
      description:
        "Thoughtful structural and aesthetic renewal of dated villas, apartments, and commercial shells—unlocking open volumes, modern systems, and elevated material value.",
      deliverables: [
        "Existing condition survey & feasibility",
        "Demolition & structural reconfiguration plans",
        "Full MEP, smart-home & HVAC upgrades",
        "End-to-end contractor coordination",
      ],
    },
    ar: {
      title: "التجديد وإعادة التأهيل",
      subtitle: "تحويل معماري شامل للعقارات القائمة",
      description:
        "تجديد هيكلي وجمالي مدروس للفلل والشقق والمساحات القائمة، لفتح الفراغات وتحديث الأنظمة ورفع القيمة المعمارية والجمالية للمكان.",
      deliverables: [
        "مسح الوضع القائم ودراسة الجدوى المعمارية",
        "مخططات الإزالة وإعادة تشكيل الفراغات",
        "تحديث الأنظمة الكهربائية والمنزل الذكي",
        "إشراف وتنسيق كامل مع المقاولين",
      ],
    },
  },
  {
    id: "custom-furniture-styling",
    number: "09",
    group: "specialized",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
    en: {
      title: "Custom Furniture & Styling",
      subtitle: "One-off pieces, textiles, art & sculptural curation",
      description:
        "Bespoke furniture designed exclusively for your architecture—paired with hand-knotted rugs, European drapery, fine art curation, and tactile ceramic objects.",
      deliverables: [
        "Bespoke dining tables, sofas & consoles",
        "Textile, leather & stone swatch curation",
        "Art advisory & sculptural object placement",
        "White-glove installation & final dressing",
      ],
    },
    ar: {
      title: "الأثاث المخصص والتنسيق الداخلي",
      subtitle: "قطع فريدة، منسوجات، أعمال فنية وتحف نحتية",
      description:
        "تصميم وتنفيذ قطع أثاث حصرية تلائم عمارة منزلك، مع اختيار السجاد اليدوي، والستائر الفاخرة، والأعمال الفنية، والقطع الخزفية النحتية.",
      deliverables: [
        "تصميم طاولات الطعام والأرائك والكونسولات الخاصة",
        "انتقاء عينات الأقمشة والجلود والأحجار",
        "استشارات الأعمال الفنية وتوزيع التحف",
        "تركيب وتنسيق نهائي بأعلى درجات العناية",
      ],
    },
  },
];
