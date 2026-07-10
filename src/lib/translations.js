export const LANGUAGES = [
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "uk", label: "UA", flag: "🇺🇦" },
  { code: "pl", label: "PL", flag: "🇵🇱" },
];

export const translations = {
  en: {
    nav: {
      about: "ABOUT",
      skills: "SKILLS",
      projects: "PROJECTS",
      contact: "CONTACT",
      resume: "DOWNLOAD CV",
    },
    hero: {
      role: "// FULLSTACK DEVELOPER",
      tagline: "I turn your ideas into functional and beautiful programs.",
      location: "POLAND — AVAILABLE",
      coords: "51.3976° N, 16.2102° E",
      scroll: "SCROLL",
    },
    about: {
      index: "01",
      label: "ABOUT",
      heading1: "MY NAME IS",
      heading2: "IHOR",
      bio1: "I am a fullstack developer passionate about building robust, scalable applications. My toolkit spans HTML, CSS, JavaScript, React, Next, Redux, SASS, TypeScript, and Node.js — with hands-on experience across modern JS libraries and frameworks.",
      bio2: "Calm, attentive, and optimistic — I approach every project with clarity and a sense of humor. I believe great software is built at the intersection of technical precision and creative thinking.",
      softSkillsLabel: "// SOFT SKILLS",
      softSkills: [
        "Fast Decision Making",
        "Complex Problem Solving",
        "Creativity & Initiative",
        "Adaptability",
        "Teamwork",
        "Stress Resistance",
        "Flexibility",
        "Endurance",
      ],
      imageMeta: "AVAILABLE FOR WORK — 2024",
    },
    skills: {
      index: "02",
      label: "TECH ARSENAL",
      heading1: "TOOLS OF",
      heading2: "THE CRAFT",
      categories: {
        LANGUAGES: "LANGUAGES",
        FRAMEWORKS: "FRAMEWORKS",
        TOOLS: "TOOLS",
        "DATA & API": "DATA & API",
      },
      itemsLabel: "ITEMS",
    },
    projects: {
      index: "03",
      label: "PROJECTS",
      heading1: "CODE",
      heading2: "LAB",
      scrollHint: "SCROLL →",
      techLabel: "// TECH STACK",
      codeBtn: "CODE",
      liveBtn: "LIVE",
      projects: [
        {
          title: "TYMCHUK.DIGITAL",
          category: "Frontend",
          description:
            "A landing page designed to help businesses grow and attract new clients. Built with modern technologies and featuring a refined, elegant design.",
        },
        {
          title: "CALL OF VICTORY",
          category: "Frontend",
          description:
            "A visually striking landing page honoring victory and resilience, featuring responsive layouts, smooth animations, and pixel-perfect design execution.",
        },
        {
          title: "AQUATRACKER",
          category: "Fullstack",
          description:
            "A team project backend for a water tracking app, featuring OAuth2 authentication, Swagger API documentation, session/refresh token management, and a fully documented REST API.",
        },
        {
          title: "PORTFOLIO",
          category: "Frontend",
          description:
            "A collaborative team portfolio website built with vanilla JavaScript and Vite, featuring modular architecture, smooth scroll animations, and a fully responsive design crafted from a Figma blueprint.",
        },
      ],
    },
    contact: {
      index: "04",
      label: "CONTACT",
      cta: "LET'S BUILD",
      ctaSub: "CLICK TO CONNECT",
      overlayTitle1: "LET'S CREATE",
      overlayTitle2: "TOGETHER",
      overlayLabel: "// GET IN TOUCH",
      overlaySub:
        "Ready to bring your next idea to life? Reach out through any of these channels.",
      contacts: {
        email: "E-MAIL",
        phone: "PHONE",
        linkedin: "LINKEDIN",
        telegram: "TELEGRAM",
        github: "GITHUB",
      },
      footerLeft: "UKRAINE / REMOTE",
    },
    footer: {
      text: "IHOR TYMCHUK — FULLSTACK DEVELOPER",
    },
    resume: {
      title: "IHOR TYMCHUK",
      subtitle: "Fullstack Developer",
      sections: {
        contact: "CONTACT",
        profile: "PROFILE",
        skills: "TECHNICAL SKILLS",
        soft: "SOFT SKILLS",
        projects: "PROJECTS",
      },
      profile:
        "Fullstack developer passionate about building robust, scalable applications. Toolkit spans HTML, CSS, JavaScript, React, Redux, SASS, TypeScript, and Node.js.",
      softSkills: [
        "Fast Decision Making",
        "Complex Problem Solving",
        "Creativity & Initiative",
        "Adaptability",
        "Teamwork",
        "Stress Resistance",
        "Flexibility",
        "Endurance",
      ],
      // projects: [
      //   {
      //     name: "Rental Car",
      //     desc: "Car rental platform with advanced filtering and booking.",
      //   },
      //   {
      //     name: "Call of Victory",
      //     desc: "Landing page with responsive layouts and smooth animations.",
      //   },
      //   {
      //     name: "AquaTracker",
      //     desc: "Team project backend for water tracking app with OAuth2 and Swagger API docs.",
      //   },
      //   {
      //     name: "Infinity Team",
      //     desc: "Team portfolio website with modular architecture and responsive design.",
      //   },
      // ],
      techGroups: {
        Languages: ["HTML5", "CSS3", "JavaScript", "TypeScript"],
        Frameworks: [
          "React",
          "Node.js",
          "Express",
          "Redux",
          "Sass",
          "Tailwind",
        ],
        Tools: [
          "Git",
          "GitHub",
          "Figma",
          "VSCode",
          "Vite",
          "NPM",
          "Postman",
          "Vercel",
        ],
        "Data & API": ["MongoDB", "REST API"],
      },
    },
  },

  uk: {
    nav: {
      about: "ПРО МЕНЕ",
      skills: "НАВИЧКИ",
      projects: "ПРОЄКТИ",
      contact: "КОНТАКТИ",
      resume: "ЗАВАНТАЖИТИ CV",
    },
    hero: {
      role: "// ФУЛСТЕК РОЗРОБНИК",
      tagline: "Перетворюю ваші ідеї на функціональні та красиві програми.",
      location: "ПОЛЬЩА — ДОСТУПНИЙ",
      coords: "51.3976° N, 16.2102° E",
      scroll: "ГОРТАЙ",
    },
    about: {
      index: "01",
      label: "ПРО МЕНЕ",
      heading1: "МЕНЕ ЗВАТИ",
      heading2: "ІГОР",
      bio1: "Я фулстек розробник, який захоплюється створенням надійних, масштабованих додатків. Мій інструментарій охоплює HTML, CSS, JavaScript, React, Next, Redux, SASS, TypeScript та Node.js — з практичним досвідом у сучасних JS бібліотеках і фреймворках.",
      bio2: "Спокійний, уважний та оптимістичний — я підходжу до кожного проєкту з ясністю та почуттям гумору. Вірю, що велике ПЗ створюється на перетині технічної точності та креативного мислення.",
      softSkillsLabel: "// SOFT SKILLS",
      softSkills: [
        "Швидке прийняття рішень",
        "Комплексне вирішення проблем",
        "Креативність та ініціатива",
        "Адаптивність",
        "Командна робота",
        "Стресостійкість",
        "Гнучкість",
        "Витривалість",
      ],
      imageMeta: "ВІДКРИТИЙ ДЛЯ РОБОТИ — 2024",
    },
    skills: {
      index: "02",
      label: "ТЕХ АРСЕНАЛ",
      heading1: "ІНСТРУМЕНТИ",
      heading2: "РЕМЕСЛА",
      categories: {
        LANGUAGES: "МОВИ",
        FRAMEWORKS: "ФРЕЙМВОРКИ",
        TOOLS: "ІНСТРУМЕНТИ",
        "DATA & API": "ДАНІ ТА API",
      },
      itemsLabel: "ЕЛЕМ.",
    },
    projects: {
      index: "03",
      label: "ПРОЄКТИ",
      heading1: "КОД",
      heading2: "ЛАБ",
      scrollHint: "ГОРТАЙ →",
      techLabel: "// ТЕХ СТЕК",
      codeBtn: "КОД",
      liveBtn: "ДЕМО",
      projects: [
        {
          title: "TYMCHUK.DIGITAL",
          category: "Frontend",
          description:
            "Сайт-лендінг для розвитку бізнесу і приведення клієнтів для фірм. Створений на сучасних технологіях з витонченим дизайном.",
        },
        {
          title: "CALL OF VICTORY",
          category: "Frontend",
          description:
            "Візуально виразна лендінг сторінка, що вшановує перемогу та стійкість, з адаптивними макетами, плавними анімаціями та піксельно точним дизайном.",
        },
        {
          title: "AQUATRACKER",
          category: "Fullstack",
          description:
            "Бекенд командного проєкту для додатку відстеження води, з OAuth2 автентифікацією, Swagger документацією API, управлінням сесіями та токенами оновлення, і повністю документованим REST API.",
        },
        {
          title: "PORTFOLIO",
          category: "Frontend",
          description:
            "Командний портфоліо сайт, створений на vanilla JavaScript та Vite, з модульною архітектурою, плавними анімаціями прокрутки та повністю адаптивним дизайном за Figma-макетом.",
        },
      ],
    },
    contact: {
      index: "04",
      label: "КОНТАКТИ",
      cta: "ПОЧНІМО",
      ctaSub: "НАТИСНИ ДЛЯ ЗВ'ЯЗКУ",
      overlayTitle1: "СТВОРЮЙМО",
      overlayTitle2: "РАЗОМ",
      overlayLabel: "// ЗВ'ЯЖІТЬСЯ",
      overlaySub:
        "Готові втілити наступну ідею? Зв'яжіться через будь-який з цих каналів.",
      contacts: {
        email: "ПОШТА",
        phone: "ТЕЛЕФОН",
        linkedin: "LINKEDIN",
        telegram: "TELEGRAM",
        github: "GITHUB",
      },
      footerLeft: "УКРАЇНА / ВІДДАЛЕНО",
    },
    footer: {
      text: "ІГОР ТИМЧУК — ФУЛСТЕК РОЗРОБНИК",
    },
    resume: {
      title: "IHOR TYMCHUK",
      subtitle: "Fullstack Розробник",
      sections: {
        contact: "КОНТАКТИ",
        profile: "ПРОФІЛЬ",
        skills: "ТЕХНІЧНІ НАВИЧКИ",
        soft: "SOFT SKILLS",
        projects: "ПРОЄКТИ",
      },
      profile:
        "Фулстек розробник, захоплений створенням надійних, масштабованих додатків. Інструментарій: HTML, CSS, JavaScript, React, Redux, SASS, TypeScript, Node.js.",
      softSkills: [
        "Швидке прийняття рішень",
        "Комплексне вирішення проблем",
        "Креативність та ініціатива",
        "Адаптивність",
        "Командна робота",
        "Стресостійкість",
        "Гнучкість",
        "Витривалість",
      ],
      // projects: [
      //   {
      //     name: "Rental Car",
      //     desc: "Платформа оренди авто з фільтрацією та бронюванням.",
      //   },
      //   {
      //     name: "Call of Victory",
      //     desc: "Лендінг з адаптивними макетами та плавними анімаціями.",
      //   },
      // ],
      techGroups: {
        Мови: ["HTML5", "CSS3", "JavaScript", "TypeScript"],
        Фреймворки: [
          "React",
          "Node.js",
          "Express",
          "Redux",
          "Sass",
          "Tailwind",
        ],
        Інструменти: [
          "Git",
          "GitHub",
          "Figma",
          "VSCode",
          "Vite",
          "NPM",
          "Postman",
          "Vercel",
        ],
        "Дані та API": ["MongoDB", "REST API"],
      },
    },
  },

  pl: {
    nav: {
      about: "O MNIE",
      skills: "UMIEJĘTNOŚCI",
      projects: "PROJEKTY",
      contact: "KONTAKT",
      resume: "POBIERZ CV",
    },
    hero: {
      role: "// FULLSTACK DEVELOPER",
      tagline: "Zmieniam Twoje pomysły w funkcjonalne i piękne programy.",
      location: "POLSKA — DOSTĘPNY",
      coords: "51.3976° N, 16.2102° E",
      scroll: "PRZEWIŃ",
    },
    about: {
      index: "01",
      label: "O MNIE",
      heading1: "NAZYWAM SIĘ",
      heading2: "IHOR",
      bio1: "Jestem fullstack developerem pasjonującym się tworzeniem solidnych, skalowalnych aplikacji. Mój zestaw narzędzi obejmuje HTML, CSS, JavaScript, React, Next, Redux, SASS, TypeScript i Node.js — z praktycznym doświadczeniem w nowoczesnych bibliotekach i frameworkach JS.",
      bio2: "Spokojny, uważny i optymistyczny — podchodzę do każdego projektu z jasnością i poczuciem humoru. Wierzę, że świetne oprogramowanie powstaje na przecięciu technicznej precyzji i kreatywnego myślenia.",
      softSkillsLabel: "// SOFT SKILLS",
      softSkills: [
        "Szybkie podejmowanie decyzji",
        "Złożone rozwiązywanie problemów",
        "Kreatywność i inicjatywa",
        "Adaptacyjność",
        "Praca zespołowa",
        "Odporność na stres",
        "Elastyczność",
        "Wytrwałość",
      ],
      imageMeta: "DOSTĘPNY DO PRACY — 2024",
    },
    skills: {
      index: "02",
      label: "ARSENAŁ TECH",
      heading1: "NARZĘDZIA",
      heading2: "REMYŚLA",
      categories: {
        LANGUAGES: "JĘZYKI",
        FRAMEWORKS: "FRAMEWORKI",
        TOOLS: "NARZĘDZIA",
        "DATA & API": "DANE I API",
      },
      itemsLabel: "POZ.",
    },
    projects: {
      index: "03",
      label: "PROJEKTY",
      heading1: "KOD",
      heading2: "LAB",
      scrollHint: "PRZEWIŃ →",
      techLabel: "// TECH STACK",
      codeBtn: "KOD",
      liveBtn: "DEMO",
      projects: [
        {
          title: "TYMCHUK.DIGITAL",
          category: "Frontend",
          description:
            "Landing page wspierający rozwój biznesu i pozyskiwanie klientów dla firm. Stworzony w oparciu o nowoczesne technologie, z eleganckim i dopracowanym designem.",
        },
        {
          title: "CALL OF VICTORY",
          category: "Frontend",
          description:
            "Wizualnie efektowna strona lądowania oddająca hołd zwycięstwu i wytrwałości, z responsywnymi układami, płynnymi animacjami i perfekcyjnym wykonaniem designu.",
        },
        {
          title: "AQUATRACKER",
          category: "Fullstack",
          description:
            "Backend projektu zespołowego dla aplikacji śledzenia wody, z autoryzacją OAuth2, dokumentacją Swagger API, zarządzaniem sesjami i tokenami odświeżania, oraz w pełni udokumentowanym REST API.",
        },
        {
          title: "PORTFOLIO",
          category: "Frontend",
          description:
            "Zespołowa strona portfolio zbudowana na vanilla JavaScript i Vite, z modułową architekturą, płynnymi animacjami przewijania i w pełni responsywnym designem z projektu Figma.",
        },
      ],
    },
    contact: {
      index: "04",
      label: "KONTAKT",
      cta: "ZACZNIJMY",
      ctaSub: "KLIKNIJ ABY POŁĄCZYĆ",
      overlayTitle1: "TWÓRZMY",
      overlayTitle2: "RAZEM",
      overlayLabel: "// SKONTAKTUJ SIĘ",
      overlaySub:
        "Gotowy, by ożywić następny pomysł? Skontaktuj się przez dowolny z tych kanałów.",
      contacts: {
        email: "E-MAIL",
        phone: "TELEFON",
        linkedin: "LINKEDIN",
        telegram: "TELEGRAM",
        github: "GITHUB",
      },
      footerLeft: "UKRAINA / ZDALNIE",
    },
    footer: {
      text: "IHOR TYMCHUK — FULLSTACK DEVELOPER",
    },
    resume: {
      title: "IHOR TYMCHUK",
      subtitle: "Fullstack Developer",
      sections: {
        contact: "KONTAKT",
        profile: "PROFIL",
        skills: "UMIEJĘTNOŚCI TECHNICZNE",
        soft: "SOFT SKILLS",
        projects: "PROJEKTY",
      },
      profile:
        "Fullstack developer pasjonujący się tworzeniem solidnych, skalowalnych aplikacji. Zestaw narzędzi: HTML, CSS, JavaScript, React, Redux, SASS, TypeScript, Node.js.",
      softSkills: [
        "Szybkie podejmowanie decyzji",
        "Złożone rozwiązywanie problemów",
        "Kreatywność i inicjatywa",
        "Adaptacyjność",
        "Praca zespołowa",
        "Odporność na stres",
        "Elastyczność",
        "Wytrwałość",
      ],
      // projects: [
      //   {
      //     name: "Rental Car",
      //     desc: "Platforma wynajmu aut z filtrowaniem i rezerwacją.",
      //   },
      //   {
      //     name: "Call of Victory",
      //     desc: "Strona lądowania z responsywnymi układami i animacjami.",
      //   },
      // ],
      techGroups: {
        Języki: ["HTML5", "CSS3", "JavaScript", "TypeScript"],
        Frameworki: [
          "React",
          "Node.js",
          "Express",
          "Redux",
          "Sass",
          "Tailwind",
        ],
        Narzędzia: [
          "Git",
          "GitHub",
          "Figma",
          "VSCode",
          "Vite",
          "NPM",
          "Postman",
          "Vercel",
        ],
        "Dane i API": ["MongoDB", "REST API"],
      },
    },
  },
};
