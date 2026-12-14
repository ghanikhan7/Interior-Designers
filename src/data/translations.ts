export type Language = "en" | "ar";

export const translations = {
  en: {
    brand: {
      name: "LUMORA",
      sub: "INTERIORS",
      fullName: "LUMORA Interiors",
      tagline: "Architectural Luxury & Spatial Poetry",
      demoNotice: "Fictional Luxury Studio Concept — Demo Showcase",
    },
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      projects: "Our Projects",
      contact: "Contact",
      bookConsultation: "Book Consultation",
      menu: "Menu",
      close: "Close",
      switchLabel: "العربية",
    },
    hero: {
      eyebrow: "INTERNATIONAL INTERIOR ARCHITECTURE",
      titleLine1: "Spaces Sculpted",
      titleLine2: "in Light & Stone",
      subtitle:
        "Bespoke residential and commercial interiors crafted from honed travertine, natural walnut, and timeless architectural proportion.",
      exploreProjects: "Explore Projects",
      requestConsultation: "Request Consultation",
      interactiveBadge: "Interactive 3D Residence",
      dragHint: "Drag to orbit · Click hotspots to inspect materials",
      mode3D: "3D Space",
      modePhoto: "Editorial View",
      cameraViews: {
        overview: "Overview",
        lounge: "Sculptural Lounge",
        fireplace: "Stone Hearth",
        lighting: "Bronze Pendant",
      },
      hotspots: {
        sofa: {
          title: "Curved Ivory Bouclé Sofa",
          category: "Custom Furniture",
          description:
            "Hand-upholstered organic silhouette in Belgian ivory bouclé over a solid kiln-dried oak plinth, tailored for effortless conversation.",
          material: "Belgian Bouclé · Natural Oak",
        },
        table: {
          title: "Monolith Travertine Table",
          category: "Bespoke Joinery",
          description:
            "Honed Roman travertine top resting on fluted walnut and brushed bronze cylinders, celebrating raw geological texture.",
          material: "Honed Travertine · Smoked Walnut",
        },
        fireplace: {
          title: "Architectural Hearth Wall",
          category: "Material Finish",
          description:
            "Floor-to-ceiling bookmatched sand limestone paired with recessed linear flame and concealed perimeter cove lighting.",
          material: "Sand Limestone · Concealed LED",
        },
        chandelier: {
          title: "Linear Brushed Bronze Pendant",
          category: "Architectural Lighting",
          description:
            "Suspended warm-dimming alabaster and patinated bronze luminaire casting a soft, sculptural glow across the living volume.",
          material: "Patinated Bronze · Honed Alabaster",
        },
        wall: {
          title: "Fluted American Walnut Panelling",
          category: "Architectural Millwork",
          description:
            "Precision-milled vertical walnut flutes finished in matte natural oil to bring acoustic warmth and rhythmic shadow.",
          material: "American Walnut · Matte Oil",
        },
      },
    },
    home: {
      intro: {
        eyebrow: "THE STUDIO",
        title: "Architecture felt before it is seen.",
        p1: "LUMORA Interiors is a multidisciplinary interior architecture studio dedicated to quiet luxury. We compose serene residential sanctuaries, flagship hospitality destinations, and refined executive workspaces where natural materials age with grace.",
        p2: "Every commission begins with light, proportion, and tactile honesty—pairing raw travertine, warm walnut, limewash plaster, and bespoke bronze craftsmanship into spaces that feel unmistakably yours.",
        cta: "Discover Our Studio",
        pillars: [
          { value: "100%", label: "Bespoke Architectural Detailing" },
          { value: "3D", label: "Photoreal Spatial Visualization" },
          { value: "EN / AR", label: "Bilingual International Practice" },
        ],
      },
      featured: {
        eyebrow: "SELECTED PORTFOLIO",
        title: "Curated Spaces",
        subtitle:
          "A curated collection of fictional concept commissions spanning private villas, penthouses, workspaces, and dining destinations.",
        viewAll: "View All Projects",
        viewProject: "Explore Space",
      },
      services: {
        eyebrow: "DISCIPLINES",
        title: "Comprehensive Interior Architecture",
        subtitle:
          "From initial spatial planning to custom furniture fabrication and final styling, every layer is orchestrated under one roof.",
        exploreAll: "Explore All 9 Services",
      },
      philosophy: {
        eyebrow: "DESIGN PHILOSOPHY",
        quote:
          "True luxury is not excess; it is the quiet confidence of honest materials, calibrated daylight, and proportions that invite stillness.",
        principles: [
          {
            num: "01",
            title: "Material Honesty",
            desc: "We specify tactile, enduring materials—honed travertine, limewash, oiled walnut, natural linen, and unlacquered bronze.",
          },
          {
            num: "02",
            title: "Choreographed Light",
            desc: "Daylight and architectural illumination are sculpted together to transform mood effortlessly from morning clarity to evening warmth.",
          },
          {
            num: "03",
            title: "Spatial Continuity",
            desc: "Seamless sightlines, concealed storage, and custom millwork dissolve visual clutter into calm architectural flow.",
          },
        ],
      },
      cta: {
        eyebrow: "PRIVATE CONSULTATION",
        title: "Begin Your Architectural Journey",
        subtitle:
          "Whether envisioning a private villa, an urban residence, or a signature commercial destination, our studio is ready to collaborate.",
        primary: "Schedule a Consultation",
        whatsapp: "Enquire via WhatsApp",
      },
    },
    about: {
      eyebrow: "ABOUT LUMORA INTERIORS",
      title: "Crafting Timeless Architectural Sanctuaries",
      subtitle:
        "A fictional international interior architecture practice rooted in material purity, sculptural restraint, and human warmth.",
      storyTitle: "Our Narrative",
      storyP1:
        "Founded as a contemporary interior architecture atelier, LUMORA Interiors bridges European modernist restraint with the rich warmth of Middle Eastern hospitality and stone craftsmanship.",
      storyP2:
        "We reject fleeting decorative trends in favour of enduring architectural clarity. Every room is conceived as a three-dimensional composition of volume, shadow, acoustic calm, and bespoke joinery.",
      philosophyEyebrow: "STUDIO ETHOS",
      philosophyTitle: "Four Pillars of Our Practice",
      pillars: [
        {
          num: "01",
          title: "Contextual Architecture",
          desc: "Each project responds to its climate, orientation, natural light, and cultural rhythm rather than imposing a template.",
        },
        {
          num: "02",
          title: "Artisanal Craft",
          desc: "We collaborate closely with master stonemasons, cabinetmakers, and metalworkers to realize custom one-off pieces.",
        },
        {
          num: "03",
          title: "Immersive 3D Precision",
          desc: "Interactive 3D spatial models allow clients to walk through proportions, lighting moods, and finishes before construction begins.",
        },
        {
          num: "04",
          title: "Turnkey Serenity",
          desc: "Rigorous technical drawings, site supervision, and white-glove styling ensure the finished space honours every millimetre of the vision.",
        },
      ],
      processEyebrow: "CREATIVE PROCESS",
      processTitle: "From Vision to Living Architecture",
      steps: [
        {
          phase: "Phase 01",
          title: "Discovery & Spatial Strategy",
          desc: "Deep architectural briefing, site analysis, lifestyle mapping, and spatial zoning to unlock the full potential of the footprint.",
        },
        {
          phase: "Phase 02",
          title: "Concept & 3D Visualization",
          desc: "Architectural moodboards, tactile material palettes, and interactive 3D interior models so every proportion and shadow is experienced early.",
        },
        {
          phase: "Phase 03",
          title: "Technical Design & Bespoke Fabrication",
          desc: "Millimetre-accurate joinery drawings, lighting control schedules, stone cutting plans, and custom furniture commissioning.",
        },
        {
          phase: "Phase 04",
          title: "Execution, Art & Final Styling",
          desc: "Dedicated site coordination, quality inspection, curated textiles, sculptural objects, and final architectural handover.",
        },
      ],
      teamEyebrow: "LEADERSHIP · DEMO PROFILES",
      teamTitle: "The Studio Team",
      teamNote:
        "Note: The following leadership profiles are fictional demo content created for this showcase.",
      team: [
        {
          name: "Layla Al-Mansoor",
          role: "Founding Principal & Creative Director",
          bio: "Leads architectural vision and material direction across flagship residential villas and hospitality commissions.",
          initials: "LM",
        },
        {
          name: "Julian Vance",
          role: "Director of Interior Architecture",
          bio: "Specializes in spatial proportion, custom walnut millwork systems, and integrated architectural lighting.",
          initials: "JV",
        },
        {
          name: "Nadia Haddad",
          role: "Head of FF&E & Bespoke Styling",
          bio: "Curates custom furniture silhouettes, European textiles, natural stones, and artisanal sculptural objects.",
          initials: "NH",
        },
        {
          name: "Tariq Al-Khoury",
          role: "Technical & 3D Visualization Lead",
          bio: "Directs BIM coordination, interactive 3D spatial walkthroughs, and precision site execution.",
          initials: "TK",
        },
      ],
    },
    servicesPage: {
      eyebrow: "OUR EXPERTISE",
      title: "Tailored Interior Architecture & Design Services",
      subtitle:
        "Nine specialized disciplines delivered with architectural discipline, bespoke craftsmanship, and end-to-end stewardship.",
      allCategories: "All Disciplines",
      residential: "Residential",
      commercial: "Commercial",
      specialized: "Specialized",
      deliverablesLabel: "Key Deliverables",
      enquireService: "Enquire About This Service",
    },
    projectsPage: {
      eyebrow: "PORTFOLIO",
      title: "Selected Works",
      subtitle:
        "Explore our curated showcase of fictional concept residences, commercial destinations, and bespoke architectural interiors.",
      demoNote: "Concept Portfolio — Fictional Demo Projects",
      categories: {
        all: "All Projects",
        villas: "Luxury Villas",
        apartments: "Apartments",
        homes: "Modern Homes",
        offices: "Offices",
        commercial: "Restaurants & Commercial",
      },
      viewDetails: "View Project",
      specs: {
        location: "Location",
        area: "Area",
        year: "Year",
        category: "Category",
        scope: "Scope",
      },
      backToProjects: "Back to All Projects",
      materialPalette: "Architectural Material Palette",
      galleryTitle: "Spatial Gallery",
      nextProject: "Next Project",
      prevProject: "Previous Project",
      inquireSimilar: "Commission a Similar Space",
    },
    contactPage: {
      eyebrow: "INQUIRIES & CONSULTATIONS",
      title: "Let’s Compose Your Space",
      subtitle:
        "Share your architectural ambitions with our studio. We welcome residential, hospitality, and executive commissions.",
      demoDisclaimer:
        "Demo Studio Notice: Contact details below are fictional placeholder information for this showcase. Form submissions provide instant demo feedback.",
      form: {
        title: "Consultation Request",
        name: "Full Name",
        namePlaceholder: "Your full name",
        phone: "Phone / WhatsApp Number",
        phonePlaceholder: "+971 50 000 0000",
        email: "Email Address",
        emailPlaceholder: "you@example.com",
        projectType: "Project Type",
        projectTypePlaceholder: "Select project type",
        projectTypes: [
          "Luxury Villa",
          "Apartment / Penthouse",
          "Modern Home Renovation",
          "Living Room & Bedroom Design",
          "Bespoke Kitchen Design",
          "Executive Office / Workspace",
          "Restaurant / Commercial Space",
          "Custom Furniture & Styling",
        ],
        message: "Project Details & Vision",
        messagePlaceholder:
          "Tell us about your location, approximate area, timeline, and architectural aspirations...",
        submit: "Submit Consultation Request",
        submitting: "Sending Request...",
        successTitle: "Demo Consultation Received",
        successMessage:
          "Thank you. Your enquiry has been validated in demo mode. In a live deployment, our architectural directors would respond within 24 hours.",
        sendAnother: "Send Another Enquiry",
        errors: {
          name: "Please enter your full name.",
          phone: "Please enter a valid phone number.",
          email: "Please enter a valid email address.",
          projectType: "Please select a project type.",
          message: "Please share a few details about your project (at least 15 characters).",
        },
      },
      whatsappCard: {
        eyebrow: "DIRECT CONCIERGE",
        title: "Prefer WhatsApp?",
        desc: "Connect directly with our studio desk for quick project enquiries, availability, and consultation scheduling.",
        button: "Chat on WhatsApp",
        prefill:
          "Hello LUMORA Interiors, I would like to enquire about an interior design consultation.",
      },
      details: {
        eyebrow: "STUDIO ATELIERS (DEMO)",
        dubai: "Dubai Design District, Bldg 07 (Demo)",
        riyadh: "Riyadh · Olaya Architectural Quarter (Demo)",
        email: "atelier@lumora-interiors.demo",
        phone: "+971 4 000 0192 (Demo)",
        hours: "Sun – Thu · 9:00 AM – 6:30 PM GST",
      },
    },
    footer: {
      about:
        "An international luxury interior architecture studio composing serene spaces in natural stone, oiled walnut, and sculpted light.",
      navigation: "Navigation",
      disciplines: "Disciplines",
      connect: "Connect",
      rights: "© 2026 LUMORA Interiors. Fictional Luxury Studio Showcase.",
      privacy: "Demo Showcase · Fictional Content",
    },
  },

  ar: {
    brand: {
      name: "لومورا",
      sub: "للتصميم الداخلي",
      fullName: "لومورا للتصميم الداخلي",
      tagline: "فخامة معمارية وشاعرية المكان",
      demoNotice: "نموذج استوديو تصميم داخلي فاخر — عرض تعريفي افتراضي",
    },
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      services: "خدماتنا",
      projects: "مشاريعنا",
      contact: "تواصل معنا",
      bookConsultation: "احجز استشارة",
      menu: "القائمة",
      close: "إغلاق",
      switchLabel: "English",
    },
    hero: {
      eyebrow: "عمارة داخلية عالمية",
      titleLine1: "مساحات منحوتة",
      titleLine2: "بالضوء والحجر",
      subtitle:
        "تصاميم داخلية سكنية وتجارية فاخرة تُصاغ من الترافرتين المصقول، خشب الجوز الطبيعي، والنسب المعمارية الخالدة.",
      exploreProjects: "استكشف المشاريع",
      requestConsultation: "اطلب استشارة",
      interactiveBadge: "مساحة سكنية تفاعلية ثلاثية الأبعاد",
      dragHint: "اسحب لتدوير المشهد · انقر على النقاط لاستعراض الخامات",
      mode3D: "عرض ثلاثي الأبعاد",
      modePhoto: "عرض فوتوغرافي",
      cameraViews: {
        overview: "نظرة شاملة",
        lounge: "جلسة المجلس",
        fireplace: "المدفأة الحجرية",
        lighting: "الإضاءة البرونزية",
      },
      hotspots: {
        sofa: {
          title: "أريكة منحنية من البوكليه العاجي",
          category: "أثاث مصمم حسب الطلب",
          description:
            "تصميم عضوي منجّد يدوياً بقماش البوكليه البلجيكي العاجي فوق قاعدة من خشب البلوط الطبيعي المجفف، لراحة راقية.",
          material: "بوكليه بلجيكي · خشب بلوط طبيعي",
        },
        table: {
          title: "طاولة ترافرتين منحوتة",
          category: "أعمال خشبية وحجرية خاصة",
          description:
            "سطح من الترافرتين الروماني المصقول يرتكز على أسطوانات من خشب الجوز المضلّع والبرونز المصقول بجمالية طبيعية.",
          material: "ترافرتين مصقول · جوز مدخن",
        },
        fireplace: {
          title: "جدار المدفأة المعماري",
          category: "تشطيبات حجرية",
          description:
            "حجر جيري رملي ممتد من الأرضية حتى السقف مع موقد خطي مدمج وإضاءة مخفية تبرز ملمس الحجر الدافئ.",
          material: "حجر جيري رملي · إضاءة مخفية",
        },
        chandelier: {
          title: "ثريا خطية من البرونز المصقول",
          category: "إضاءة معمارية",
          description:
            "وحدة إضاءة معلّقة من الألاباستر والبرونز المعتّق تمنح توهجاً دافئاً وهادئاً يعزز فخامة الفراغ المعيشي.",
          material: "برونز معتّق · ألاباستر مصقول",
        },
        wall: {
          title: "تجاليد خشب الجوز الأمريكي المضلّع",
          category: "أعمال نجارة معمارية",
          description:
            "ألواح طولية دقيقة من خشب الجوز المعالج بالزيت الطبيعي المطفي لإضافة دفء صوتي وإيقاع بصري متناغم.",
          material: "جوز أمريكي · زيت طبيعي مطفي",
        },
      },
    },
    home: {
      intro: {
        eyebrow: "عن الاستوديو",
        title: "عمارة يُشعر بها قبل أن تُرى.",
        p1: "لومورا للتصميم الداخلي هو استوديو عمارة داخلية متعدد التخصصات يكرّس رؤيته للفخامة الهادئة. نصمم ملاذات سكنية راقية، ووجهات ضيافة مميزة، ومساحات عمل تنفيذية تزداد جمالاً مع مرور الزمن.",
        p2: "يبدأ كل مشروع بدراسة الضوء والنسب وصدق الخامات—لنجمع بين الترافرتين الطبيعي، وخشب الجوز الدافئ، والطلاء الجيري، والحرفية البرونزية في فراغات تعبّر عن هويتك.",
        cta: "تعرّف على الاستوديو",
        pillars: [
          { value: "١٠٠٪", label: "تفاصيل معمارية مخصصة" },
          { value: "3D", label: "تصور فراغي ثلاثي الأبعاد" },
          { value: "AR / EN", label: "ممارسة عالمية ثنائية اللغة" },
        ],
      },
      featured: {
        eyebrow: "مختارات الأعمال",
        title: "مساحات مختارة",
        subtitle:
          "مجموعة مختارة من المشاريع المفاهيمية الافتراضية التي تشمل الفلل الفاخرة، الشقق البنتهاوس، المكاتب، والمطاعم الراقية.",
        viewAll: "عرض جميع المشاريع",
        viewProject: "استكشف المشروع",
      },
      services: {
        eyebrow: "التخصصات",
        title: "عمارة داخلية متكاملة",
        subtitle:
          "من التخطيط الفراغي الأولي وحتى تصنيع الأثاث المخصص والتنسيق النهائي، ندير كل تفصيل بتناغم تام تحت سقف واحد.",
        exploreAll: "استعرض جميع الخدمات التسع",
      },
      philosophy: {
        eyebrow: "فلسفة التصميم",
        quote:
          "الفخامة الحقيقية ليست في المبالغة؛ بل في الثقة الهادئة للخامات الصادقة، والإضاءة المدروسة، والنسب التي تدعو إلى السكينة.",
        principles: [
          {
            num: "٠١",
            title: "صدق الخامات",
            desc: "نختار خامات طبيعية تدوم طويلاً: الترافرتين المصقول، الطلاء الجيري، خشب الجوز المزيت، الكتان الطبيعي، والبرونز.",
          },
          {
            num: "٠٢",
            title: "هندسة الضوء",
            desc: "ننسّق بين ضوء النهار الطبيعي والإضاءة المعمارية المخفية لتحويل أجواء المكان بسلاسة من إشراقة الصباح إلى دفء المساء.",
          },
          {
            num: "٠٣",
            title: "انسيابية الفراغ",
            desc: "خطوط رؤية متصلة، وحلول تخزين مخفية، وأعمال نجارة مخصصة تزيل التشتيت البصري وتمنح المكان هدوءاً معمارياً.",
          },
        ],
      },
      cta: {
        eyebrow: "استشارة خاصة",
        title: "ابدأ رحلتك المعمارية معنا",
        subtitle:
          "سواء كنت تخطط لفيلا خاصة، شقة عصرية، أو وجهة تجارية استثنائية، فريقنا مستعد لتحويل رؤيتك إلى واقع ملموس.",
        primary: "احجز جلسة استشارية",
        whatsapp: "تواصل عبر واتساب",
      },
    },
    about: {
      eyebrow: "عن لومورا للتصميم الداخلي",
      title: "نصوغ ملاذات معمارية تتجاوز الزمن",
      subtitle:
        "استوديو عمارة داخلية عالمي افتراضي يرتكز على نقاء الخامات، والرصانة النحتية، والدفء الإنساني.",
      storyTitle: "قصتنا",
      storyP1:
        "تأسست لومورا للتصميم الداخلي كأتيليه معاصر للعمارة الداخلية يجمع بين الرصانة الحداثية الأوروبية ودفء الضيافة الشرق أوسطية وحرفية الحجر الطبيعي.",
      storyP2:
        "نبتعد عن الصيحات الزخرفية العابرة لنركز على الوضوح المعماري الدائم. يُصمَّم كل فراغ كتكوين ثلاثي الأبعاد يوازن بين الحجم والظل والهدوء الصوتي والأعمال الخشبية المتقنة.",
      philosophyEyebrow: "مبادئ الاستوديو",
      philosophyTitle: "أربع ركائز لمنهجيتنا",
      pillars: [
        {
          num: "٠١",
          title: "عمارة مرتبطة بالمكان",
          desc: "يستجيب كل مشروع للمناخ واتجاه الضوء الطبيعي وإيقاع الحياة بدلاً من تطبيق قوالب مكررة.",
        },
        {
          num: "٠٢",
          title: "الحرفية المتقنة",
          desc: "نتعاون مع أمهر حرفيي الحجر والنجارة والمعادن لتنفيذ قطع معمارية وأثاث فريد لا يتكرر.",
        },
        {
          num: "٠٣",
          title: "دقة التصور ثلاثي الأبعاد",
          desc: "تتيح نماذجنا التفاعلية ثلاثية الأبعاد للعملاء استكشاف النسب والإضاءة والخامات قبل بدء التنفيذ.",
        },
        {
          num: "٠٤",
          title: "تنفيذ متكامل بلا عناء",
          desc: "مخططات تنفيذية دقيقة وإشراف ميداني وتنسيق نهائي يضمن تطابق الواقع مع الرؤية التصميمية بأدق المليمترات.",
        },
      ],
      processEyebrow: "المنهجية الإبداعية",
      processTitle: "من الفكرة إلى عمارة تنبض بالحياة",
      steps: [
        {
          phase: "المرحلة ٠١",
          title: "الاستكشاف واستراتيجية الفراغ",
          desc: "دراسة معمارية معمقة، تحليل الموقع، وفهم أسلوب الحياة لتقسيم المساحات بأقصى كفاءة وجمال.",
        },
        {
          phase: "المرحلة ٠٢",
          title: "المفهوم والتصور ثلاثي الأبعاد",
          desc: "لوحات إلهام معمارية، عينات خامات ملموسة، ونماذج ثلاثية الأبعاد تفاعلية لاستشعار النسب والضوء مبكراً.",
        },
        {
          phase: "المرحلة ٠٣",
          title: "المخططات التنفيذية والتصنيع الخاص",
          desc: "رسومات تفصيلية لأعمال النجارة، جداول التحكم بالإضاءة، مخططات قص الحجر، وتصنيع قطع الأثاث المخصصة.",
        },
        {
          phase: "المرحلة ٠٤",
          title: "الإشراف، الأعمال الفنية والتنسيق النهائي",
          desc: "متابعة ميدانية دقيقة، فحص جودة التشطيبات، اختيار المنسوجات والتحف النحتية، وتسليم المشروع بأعلى معايير الفخامة.",
        },
      ],
      teamEyebrow: "القيادة الإبداعية · محتوى تجريبي",
      teamTitle: "فريق الاستوديو",
      teamNote:
        "ملاحظة: ملفات الفريق التالية هي محتوى تجريبي افتراضي أُعدّ لأغراض هذا العرض.",
      team: [
        {
          name: "ليلى المنصور",
          role: "الشريكة المؤسسة والمديرة الإبداعية",
          bio: "تقود الرؤية المعمارية وتوجه الخامات في مشاريع الفلل السكنية الكبرى ووجهات الضيافة الفاخرة.",
          initials: "ل م",
        },
        {
          name: "جوليان فانس",
          role: "مدير العمارة الداخلية",
          bio: "متخصص في النسب الفراغية، وأنظمة التجاليد الخشبية المخصصة من الجوز، والإضاءة المعمارية المدمجة.",
          initials: "ج ف",
        },
        {
          name: "نادية حداد",
          role: "رئيسة قسم الأثاث والتنسيق الخاص",
          bio: "تشرف على تصميم قطع الأثاث المخصصة، واختيار الأقمشة الأوروبية، والأحجار الطبيعية، والقطع النحتية.",
          initials: "ن ح",
        },
        {
          name: "طارق الخوري",
          role: "قائد التصور ثلاثي الأبعاد والتنسيق التقني",
          bio: "يدير النمذجة المعمارية التفاعلية، والجولات ثلاثية الأبعاد، ودقة التنفيذ الهندسي في الموقع.",
          initials: "ط خ",
        },
      ],
    },
    servicesPage: {
      eyebrow: "خبراتنا",
      title: "خدمات العمارة والتصميم الداخلي المخصصة",
      subtitle:
        "تسعة تخصصات متكاملة نقدمها بانضباط معماري، وحرفية استثنائية، وإشراف شامل من الفكرة حتى التسليم.",
      allCategories: "جميع التخصصات",
      residential: "سكني",
      commercial: "تجاري",
      specialized: "تخصصي",
      deliverablesLabel: "أبرز المخرجات",
      enquireService: "استفسر عن هذه الخدمة",
    },
    projectsPage: {
      eyebrow: "معرض الأعمال",
      title: "مشاريعنا المختارة",
      subtitle:
        "استعرض مجموعتنا المختارة من التصاميم المفاهيمية الافتراضية للفلل الفاخرة، الشقق، المنازل الحديثة، المكاتب، والمطاعم.",
      demoNote: "معرض مفاهيمي — مشاريع تجريبية افتراضية",
      categories: {
        all: "جميع المشاريع",
        villas: "فلل فاخرة",
        apartments: "شقق سكنية",
        homes: "منازل حديثة",
        offices: "مكاتب",
        commercial: "مطاعم ومساحات تجارية",
      },
      viewDetails: "تفاصيل المشروع",
      specs: {
        location: "الموقع",
        area: "المساحة",
        year: "السنة",
        category: "الفئة",
        scope: "نطاق العمل",
      },
      backToProjects: "العودة إلى جميع المشاريع",
      materialPalette: "لوحة الخامات المعمارية",
      galleryTitle: "معرض الصور الفراغية",
      nextProject: "المشروع التالي",
      prevProject: "المشروع السابق",
      inquireSimilar: "اطلب تصميماً مشابهاً",
    },
    contactPage: {
      eyebrow: "الاستفسارات والاستشارات",
      title: "لنصمّم مساحتك معاً",
      subtitle:
        "شاركنا تطلعاتك المعمارية. نرحب بالمشاريع السكنية الفاخرة، ووجهات الضيافة، ومساحات العمل التنفيذية.",
      demoDisclaimer:
        "تنويه تجريبي: بيانات التواصل أدناه افتراضية لأغراض العرض، وإرسال النموذج يعرض تأكيداً تجريبياً فورياً.",
      form: {
        title: "طلب استشارة تصميمية",
        name: "الاسم الكامل",
        namePlaceholder: "اكتب اسمك الكامل",
        phone: "رقم الهاتف / واتساب",
        phonePlaceholder: "+971 50 000 0000",
        email: "البريد الإلكتروني",
        emailPlaceholder: "you@example.com",
        projectType: "نوع المشروع",
        projectTypePlaceholder: "اختر نوع المشروع",
        projectTypes: [
          "فيلا فاخرة",
          "شقة / بنتهاوس",
          "تجديد منزل حديث",
          "تصميم غرفة معيشة ونوم",
          "تصميم مطبخ مخصص",
          "مكتب تنفيذي / مساحة عمل",
          "مطعم / مساحة تجارية",
          "أثاث مخصص وتنسيق داخلي",
        ],
        message: "تفاصيل المشروع والرؤية",
        messagePlaceholder:
          "أخبرنا عن موقع المشروع، المساحة التقريبية، الجدول الزمني، وتطلعاتك المعمارية...",
        submit: "إرسال طلب الاستشارة",
        submitting: "جارٍ الإرسال...",
        successTitle: "تم استلام طلب الاستشارة (عرض تجريبي)",
        successMessage:
          "شكراً لتواصلك معنا. تم التحقق من بياناتك بنجاح في الوضع التجريبي. في النسخة الحية سيتواصل معك فريقنا المعماري خلال ٢٤ ساعة.",
        sendAnother: "إرسال استفسار آخر",
        errors: {
          name: "يرجى إدخال الاسم الكامل.",
          phone: "يرجى إدخال رقم هاتف صحيح.",
          email: "يرجى إدخال بريد إلكتروني صحيح.",
          projectType: "يرجى اختيار نوع المشروع.",
          message: "يرجى مشاركة بعض التفاصيل عن مشروعك (١٥ حرفاً على الأقل).",
        },
      },
      whatsappCard: {
        eyebrow: "تواصل مباشر",
        title: "تفضل التواصل عبر واتساب؟",
        desc: "تواصل مباشرة مع مكتب الاستوديو للاستفسارات السريعة، وتحديد مواعيد الاستشارات، ومعرفة توفر الفريق.",
        button: "محادثة عبر واتساب",
        prefill:
          "مرحباً لومورا للتصميم الداخلي، أود الاستفسار عن حجز استشارة للتصميم الداخلي.",
      },
      details: {
        eyebrow: "مكاتب الاستوديو (بيانات افتراضية)",
        dubai: "حي دبي للتصميم، المبنى ٠٧ (افتراضي)",
        riyadh: "الرياض · الحي المعماري بالعليا (افتراضي)",
        email: "atelier@lumora-interiors.demo",
        phone: "+971 4 000 0192 (افتراضي)",
        hours: "الأحد – الخميس · ٩:٠٠ صباحاً – ٦:٣٠ مساءً",
      },
    },
    footer: {
      about:
        "استوديو عمارة داخلية عالمي فاخر يصوغ مساحات هادئة من الحجر الطبيعي، وخشب الجوز المزيت، والضوء المنحوت.",
      navigation: "التنقل",
      disciplines: "التخصصات",
      connect: "تواصل معنا",
      rights: "© ٢٠٢٦ لومورا للتصميم الداخلي. عرض تعريفي افتراضي.",
      privacy: "عرض تجريبي · محتوى افتراضي",
    },
  },
};
