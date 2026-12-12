import type {
  Work,
  SkillItem,
  EducationItem,
  CertificateItem,
} from "@/models/types";


export const PORTFOLIO_WORKS: Work[] = [
  {
    _id: "6a632e3f074f077ae81fb1f0",
    title: "Computer Club, Department of CSE, Netrokona University",
    status: "live",
    tags: ["TypeScript", "Next.js", "Express", "MongoDB", "Tailwind"],
    short_description:
      "A production-ready full-stack TypeScript web application for the Computer Club, Department of CSE, Netrokona University.",
    featured: true,
    image: [
      "/images/projects/neucc/neucc.webp",
      "/images/projects/neucc/neucc-01.webp",
      "/images/projects/neucc/neucc-02.webp",
      "/images/projects/neucc/neucc-03.webp",
    ],
    githubUrl: "https://github.com/Najmul-Huda70/neucc/blob/main/README.md",
    liveUrl: "https://neucc.najmul70.me",
  },
  {
    _id: "6a7d4f06475e9ed9ffd1748d",
    title: "2nd Home — Mess Management System",
    status: "live",
    tags: [
      "Next.js",
      "TypeScript",
      "Express",
      "PostgreSQL",
      "Prisma",
      "TanStack Query",
    ],
    short_description:
      "A modern, full-stack, automated mess management web application for bachelor occupants, students, and hostel boarders.",
    featured: true,
    image: [
      "/images/projects/2nd-home/second-home.webp",
      "/images/projects/2nd-home/second-home-01.webp",
      "/images/projects/2nd-home/second-home-02.webp",
      "/images/projects/2nd-home/second-home-03.webp",
    ],
    githubUrl: "https://github.com/Najmul-Huda70/2nd-Home",
    liveUrl: "https://2nd-home.najmul70.me",
  },
  {
    _id: "6a6303acaa456698a8654fab",
    title: "Aura Canvas – Online Art Marketplace",
    status: "live",
    tags: ["Next.js", "Express", "MongoDB", "JavaScript"],
    short_description:
      "Aura Canvas is a full-stack digital platform that connects art lovers, collectors, and buyers with talented artists. The platform allows users to browse, discover, and purchase original artworks, while artists can upload and manage their creations, and an admin oversees the entire system.",
    featured: true,
    image: ["/images/projects/aura-canvas/aura-canvas.webp"],
    githubUrl:
      "https://github.com/Najmul-Huda70/aura-canvas-client/blob/main/README.md",
    liveUrl: "https://aura-canvas-client.vercel.app",
  },
  {
    _id: "6a630966afd10b80b1b65992",
    title: "MediQueue",
    status: "live",
    tags: ["Next.js", "JavaScript", "Express", "MongoDB"],
    short_description:
      "MediQueue is a robust, full-stack web application engineered to bridge the gap between medical aspirants, students, and professional tutors. The platform simplifies online learning schedules, eliminates scheduling conflicts, and provides a structured interface for managing tutor profiles, dynamic bookings, and learning workflows.",
    featured: true,
    image: ["/images/projects/mediqueue/mediqueue.webp"],
    githubUrl:
      "https://github.com/Najmul-Huda70/MediQueue-client/blob/main/README.md",
    liveUrl: "https://medi-client-najmul.vercel.app",
  },
];
export const PORTFOLIO_SKILLS: SkillItem[] = [
  // Languages
  { _id: "lang-js", name: "JavaScript (ES6+)", category: "Languages", percentage: 88, icon: "code", subtitle: "", order: 0 },
  { _id: "lang-ts", name: "TypeScript (Generics, Utility Types)", category: "Languages", percentage: 82, icon: "code", subtitle: "", order: 1 },
  { _id: "lang-cpp", name: "C++", category: "Languages", percentage: 92, icon: "code", subtitle: "", order: 2 },
  { _id: "lang-c", name: "C", category: "Languages", percentage: 92, icon: "code", subtitle: "", order: 3 },

  // Frontend & State
  { _id: "fe-react", name: "React.js", category: "Frontend & State", percentage: 90, icon: "code", subtitle: "", order: 0 },
  { _id: "fe-next", name: "Next.js (App Router)", category: "Frontend & State", percentage: 86, icon: "code", subtitle: "", order: 1 },
  { _id: "fe-html", name: "HTML5", category: "Frontend & State", percentage: 95, icon: "code", subtitle: "", order: 3 },
  { _id: "fe-css", name: "CSS3", category: "Frontend & State", percentage: 90, icon: "code", subtitle: "", order: 4 },
  { _id: "fe-tw", name: "Tailwind CSS", category: "Frontend & State", percentage: 92, icon: "code", subtitle: "", order: 5 },
  { _id: "fe-daisy", name: "DaisyUI", category: "Frontend & State", percentage: 85, icon: "code", subtitle: "", order: 6 },
  { _id: "fe-shadcn", name: "Shadcn UI", category: "Frontend & State", percentage: 86, icon: "code", subtitle: "", order: 7 },
  { _id: "fe-radix", name: "Radix UI", category: "Frontend & State", percentage: 80, icon: "code", subtitle: "", order: 8 },
  { _id: "fe-rhf", name: "React Hook Form", category: "Frontend & State", percentage: 85, icon: "code", subtitle: "", order: 9 },
  { _id: "fe-zod", name: "Zod", category: "Frontend & State", percentage: 82, icon: "code", subtitle: "", order: 10 },
  { _id: "fe-tanstack-virtual", name: "TanStack Virtual", category: "Frontend & State", percentage: 76, icon: "code", subtitle: "", order: 12 },
  { _id: "state-zustand", name: "Zustand", category: "Frontend & State", percentage: 84, icon: "code", subtitle: "", order: 13 },
  { _id: "state-hooks", name: "React Hooks", category: "Frontend & State", percentage: 90, icon: "code", subtitle: "", order: 14 },
  { _id: "state-api", name: "API Integration", category: "Frontend & State", percentage: 88, icon: "code", subtitle: "", order: 15 },
  { _id: "state-cache", name: "Data Fetching & Caching", category: "Frontend & State", percentage: 82, icon: "code", subtitle: "", order: 16 },

  // Backend & Database
  { _id: "be-node", name: "Node.js", category: "Backend & Database", percentage: 90, icon: "code", subtitle: "", order: 0 },
  { _id: "be-express", name: "Express.js", category: "Backend & Database", percentage: 84, icon: "code", subtitle: "", order: 1 },
  { _id: "be-rest", name: "REST APIs", category: "Backend & Database", percentage: 88, icon: "code", subtitle: "", order: 2 },
  { _id: "be-pg", name: "PostgreSQL", category: "Backend & Database", percentage: 78, icon: "code", subtitle: "", order: 3 },
  { _id: "be-prisma", name: "Prisma ORM", category: "Backend & Database", percentage: 80, icon: "code", subtitle: "", order: 4 },
  { _id: "be-mongo", name: "MongoDB", category: "Backend & Database", percentage: 88, icon: "code", subtitle: "", order: 5 },

  // Performance & Tools
  { _id: "perf-cwv", name: "Core Web Vitals (INP, CLS, LCP)", category: "Performance & Tools", percentage: 82, icon: "code", subtitle: "", order: 0 },
  { _id: "perf-a11y", name: "Web Accessibility", category: "Performance & Tools", percentage: 82, icon: "code", subtitle: "", order: 5 },
  { _id: "tools-git", name: "Git", category: "Performance & Tools", percentage: 88, icon: "code", subtitle: "", order: 6 },
  { _id: "tools-github", name: "GitHub (PR Workflows & Code Review)", category: "Performance & Tools", percentage: 86, icon: "code", subtitle: "", order: 7 },
  { _id: "tools-vercel", name: "Vercel", category: "Performance & Tools", percentage: 90, icon: "code", subtitle: "", order: 8 },
  { _id: "tools-render", name: "Render", category: "Performance & Tools", percentage: 84, icon: "code", subtitle: "", order: 9 },
  { _id: "tools-postman", name: "Postman", category: "Performance & Tools", percentage: 86, icon: "code", subtitle: "", order: 10 },
  { _id: "tools-devtools", name: "Chrome DevTools", category: "Performance & Tools", percentage: 88, icon: "code", subtitle: "", order: 11 },
] as SkillItem[];

export const PORTFOLIO_EDUCATIONS: EducationItem[] = [
  {
    "_id": "6a608ae1b695541f505c1570",
    "degree": "B.Sc in Computer Science & Engineering",
    "institution": "Netrokona University, Netrokona",
    "fieldOfStudy": "",
    "period": "2023 - Present",
    "description": "",
    "grade": "",
    "logo": "/images/education/netrokona-university.png",
    "order": 0
  },
  {
    "_id": "6a60d9210cc65ffbd08c6b2b",
    "degree": "Higher School Certificate (HSC)",
    "institution": "Royal Media College, Mymensingh",
    "fieldOfStudy": "Science",
    "period": "2019 - 2021",
    "description": "",
    "grade": "",
    "logo": "/images/education/royal-media-college.jpg",
    "order": 0
  }
] as EducationItem[];

export const PORTFOLIO_CERTIFICATES: CertificateItem[] = [
  {
    "_id": "6a907d15d81151aca1389ac3",
    "title": "Complete Web Development Course",
    "issuer": "Programming Hero",
    "issueDate": "Aug 2026",
    "credentialUrl": "https://drive.google.com/file/d/16A1pg66IlPnvcxPCzt1BWhEgQkvXx-QE/view?usp=sharing",
    "credentialId": "",
    "image": "/images/certificates/ph-batch-13.jpg",
    "pdfUrl": "/images/certificates/ph-web-dev.pdf",
    "description": "Full-stack web development training covering HTML, CSS, JavaScript, React.js, Next.js, Node.js, Express.js, and MongoDB, with AI-powered development practices.",
    "order": 0
  },
  {
    "_id": "icpc-dhaka-regional-2025",
    "title": "ICPC Onsite Contest 2025",
    "issuer": "ICPC",
    "issueDate": "Dec 2025",
    "credentialId": "E20K3SWR4FXW",
    "pdfUrl": "/images/certificates/icpc-2025.png",
    "contestStats": {
      "team": "Team_Chronicle",
      "solved": "1 Problem",
      "rank": "208 / 313+"
    },
    "description": "Participated in the 2025 ICPC Asia Dhaka Regional Onsite Contest at BUBT as Team_Chronicle.",
    "order": 1
  },
  {
    "_id": "cuet-iupc-2025",
    "title": "CUET IUPC 2025",
    "issuer": "Chittagong University of Engineering & Technology",
    "issueDate": "Dec 2025",
    "pdfUrl": "/images/certificates/cuet-iupc-2025.pdf",
    "contestStats": {
      "team": "Team_Chronicle",
      "solved": "3 Problems",
      "rank": "97 / 130"
    },
    "description": "Represented Netrokona University at the CUET Inter-University Programming Contest (CSE Fest 2025).",
    "order": 2
  },
  {
    "_id": "nsu-iupc-2026",
    "title": "NSU IUPC - 2026",
    "issuer": "North South University",
    "issueDate": "Jun 2026",
    "pdfUrl": "/images/certificates/nsu-iupc-2026.jpeg",
    "contestStats": {
      "team": "Team_Chronicle",
      "solved": "1 Problem",
      "rank": ""
    },
    "description": "Represented Netrokona University at the North South University Inter-University Programming Contest 2026.",
    "order": 3
  },
  {
    "_id": "iut-iupc-2026",
    "title": "IUT IUPC — 12th ICT Fest 2026",
    "issuer": "Islamic University of Technology (IUT)",
    "issueDate": "Jul 2026",
    "pdfUrl": "/images/certificates/iut-iupc-2026.jpeg",
    "contestStats": {
      "team": "Team_Chronicle",
      "solved": "3 Problems",
      "rank": ""
    },
    "description": "Team Chronicle at the Inter University Programming Contest (IUPC), 12th ICT Fest 2026, Islamic University of Technology (IUT).",
    "order": 4
  }
] as CertificateItem[];

