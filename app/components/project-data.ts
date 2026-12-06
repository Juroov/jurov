type Screenshot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

type Project = {
  id: string;
  title: string;
  tabTitle?: string;
  category: string;
  kind: "mobile" | "web";
  description: string;
  role?: string;
  points: string[];
  stack: string[];
  href: string;
  action: string;
  screenshots: [Screenshot, ...Screenshot[]];
};

export const crescentsLab: Project = {
  id: "crescents-lab",
  title: "Crescents Lab",
  category: "Fragrance brand website",
  kind: "web",
  description: "A fragrance catalog with an interactive 3D perfume bottle.",
  points: [
    "Interactive 3D bottle on the homepage",
    "Fragrance catalog and scent guide",
    "Product enquiry flow",
  ],
  stack: ["HTML5", "CSS", "Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js", "Vercel"],
  href: "https://crescentslab.vercel.app/",
  action: "Visit live site",
  screenshots: [
    {
      src: "/project-previews/crescents-lab.webp",
      alt: "Crescents Lab homepage showing the perfume bottle and Create scents with love headline",
      caption: "Live homepage",
      width: 1440,
      height: 900,
    },
  ],
};

export const projects: Project[] = [
  {
    id: "fitplay",
    title: "FitPlay",
    category: "Mobile app",
    kind: "mobile",
    description: "Plan workouts, track lifts, and review your training history.",
    role: "Product design & Flutter development",
    points: [
      "Weekly splits and daily routines",
      "Sets, weights, and session timing",
      "Training history and consistency",
    ],
    stack: ["Flutter", "Firebase"],
    href: "https://github.com/Juroov/FitPlay",
    action: "View GitHub",
    screenshots: [
      {
        src: "/fitplay-today.png",
        alt: "FitPlay Today screen showing the week, recovery day, and upcoming programs",
        caption: "Today",
        width: 965,
        height: 2048,
      },
      {
        src: "/fitplay-schedule.png",
        alt: "FitPlay Schedule screen showing the weekly workout split",
        caption: "Weekly plan",
        width: 972,
        height: 2048,
      },
    ],
  },
  {
    id: "bulsu-msc",
    title: "BulSU Microsoft Student Community",
    tabTitle: "BulSU MSC",
    category: "Organizational website",
    kind: "web",
    description: "The official website and member portal for BulSU MSC.",
    role: "Lead Project Manager · Director of Media",
    points: [
      "Organization news and activities",
      "Event registration and calendar",
      "Member portal and profiles",
    ],
    stack: ["HTML5", "CSS", "Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
    href: "https://bulsumsc.org/",
    action: "Visit live site",
    screenshots: [
      {
        src: "/project-previews/bulsu-msc-homepage.webp",
        alt: "BulSU Microsoft Student Community homepage with the headline Inspire. Teach. Promote.",
        caption: "Live homepage",
        width: 1440,
        height: 900,
      },
    ],
  },
  crescentsLab,
  {
    id: "argonavis",
    title: "ArgoNavis",
    category: "Fleet management platform",
    kind: "web",
    description: "Vehicle booking and fleet tracking for PRIME Philippines.",
    role: "UI/UX & Frontend Development Intern",
    points: [
      "Responsive corporate booking interfaces",
      "Reusable design system with light and dark modes",
      "Fleet dispatch and trip tracking",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs", "MongoDB", "Docker", "GitHub Actions", "CI/CD pipelines", "Turborepo"],
    href: "https://github.com/prime-philippines/PRIME-Philippines-Intelligent-Fleet-and-Mobility-Management-System",
    action: "View on GitHub",
    screenshots: [
      {
        src: "/project-previews/argonavis.webp",
        alt: "PRIME Philippines ArgoNavis sign-in screen with email and password fields",
        caption: "Sign-in screen · local build",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    id: "margal-sports",
    title: "Margal Sports Center",
    tabTitle: "Margal Sports",
    category: "Sports venue website",
    kind: "web",
    description: "Court booking and event rentals in Bustos, Bulacan.",
    points: [
      "Court information and rates",
      "Session availability",
      "Event rental details",
    ],
    stack: ["HTML5", "CSS", "JavaScript", "React", "React Router", "Supabase", "Vercel"],
    href: "https://margal-sports.vercel.app/",
    action: "Visit live site",
    screenshots: [
      {
        src: "/project-previews/margal-sports.webp",
        alt: "Margal Sports Center homepage with the headline Your game. Your rules. and a court diagram",
        caption: "Live homepage",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    id: "hakotlahat",
    title: "HakotLahat",
    category: "Full-stack web app",
    kind: "web",
    description: "Waste reporting and pickup coordination for residents and collection teams.",
    role: "Frontend architecture & UI design",
    points: [
      "Photo-based waste reports",
      "AI-assisted classification",
      "Collection routes and request tracking",
    ],
    stack: ["Next.js", "Supabase", "Gemini AI"],
    href: "https://www.hakotlahat.com/",
    action: "Visit live site",
    screenshots: [
      {
        src: "/project-previews/hakotlahat-live.webp",
        alt: "HakotLahat homepage with a pickup request and dashboard preview",
        caption: "Homepage and dashboard preview",
        width: 1440,
        height: 900,
      },
    ],
  },
  {
    id: "kuya-juan",
    title: "Kuya Juan",
    category: "Client website",
    kind: "web",
    description: "A financial advisor’s site for services and consultation enquiries.",
    role: "Web design & frontend development",
    points: [
      "Advisor profile and services",
      "Step-by-step consultations",
      "Clear contact options",
    ],
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
    href: "https://clients-portfolio.vercel.app/",
    action: "Visit live site",
    screenshots: [
      {
        src: "/project-previews/kuya-juan-live.webp",
        alt: "Kuya Juan homepage with the Financial Kuya headline and consultation links",
        caption: "Homepage",
        width: 1440,
        height: 900,
      },
      {
        src: "/project-previews/kuya-juan-process-live.webp",
        alt: "Kuya Juan website explaining the financial planning process",
        caption: "The planning process",
        width: 1440,
        height: 1000,
      },
    ],
  },
  {
    id: "fro-solar",
    title: "FRO Solar",
    category: "Client website",
    kind: "web",
    description: "Solar installation guides, project showcases, and quote enquiries.",
    role: "Brand direction, frontend & deployment",
    points: [
      "Systems and installation showcase",
      "Simple solar guides",
      "Quote enquiries",
    ],
    stack: ["Next.js", "TypeScript", "Framer Motion"],
    href: "https://frosolar.vercel.app/",
    action: "Visit live site",
    screenshots: [
      {
        src: "/project-previews/fro-solar-live.webp",
        alt: "FRO Solar homepage with rooftop panel installation and the Solar power for homes and businesses headline",
        caption: "Homepage",
        width: 1440,
        height: 900,
      },
      {
        src: "/project-previews/fro-solar-systems-live.webp",
        alt: "FRO Solar systems section with grid-tied, hybrid, and off-grid options",
        caption: "Solar systems",
        width: 1440,
        height: 900,
      },
    ],
  },
];
