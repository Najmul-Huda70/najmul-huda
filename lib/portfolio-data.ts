import type {
  Work,
  SkillItem,
  EducationItem,
  ExperienceItem,
  CertificateItem,
  BlogPost,
  CategoryItem,
} from "@/models/types";

export const PORTFOLIO_WORKS: Work[] = [
  {
    "_id": "6a6303acaa456698a8654fab",
    "title": "Aura Canvas – Online Art Marketplace",
    "category": "web-development",
    "status": "live",
    "year": 2026,
    "type": "personal",
    "tags": [
      "Next.js",
      "Express",
      "MongoDB",
      "JavaScript"
    ],
    "short_description": "Aura Canvas is a full-stack digital platform that connects art lovers, collectors, and buyers with talented artists. The platform allows users to browse, discover, and purchase original artworks, while artists can upload and manage their creations, and an admin oversees the entire system.",
    "featured": true,
    "image": [
      "https://i.ibb.co/WNzqtML2/aura-canvas.png"
    ],
    "githubUrl": "https://github.com/Najmul-Huda70/aura-canvas-client/blob/main/README.md"
  },
  {
    "_id": "6a630966afd10b80b1b65992",
    "title": "MediQueue",
    "category": "web-development",
    "status": "live",
    "year": 2026,
    "type": "personal",
    "tags": [
      "Next.js",
      "JavaScript",
      "Express",
      "MongoDB"
    ],
    "short_description": "MediQueue is a robust, full-stack web application engineered to bridge the gap between medical aspirants, students, and professional tutors. The platform simplifies online learning schedules, eliminates scheduling conflicts, and provides a structured interface for managing tutor profiles, dynamic bookings, and learning workflows.",
    "featured": true,
    "image": [
      "https://i.ibb.co/Z1HWL96r/medi-Card.png",
      "https://i.ibb.co/PvpTyRbz/medi.png"
    ],
    "githubUrl": "https://github.com/Najmul-Huda70/MediQueue-client/blob/main/README.md"
  },
  {
    "_id": "6a632e3f074f077ae81fb1f0",
    "title": "Netrokona University Computer Club",
    "category": "web-development",
    "status": "live",
    "year": 2026,
    "type": "team",
    "tags": [
      "TypeScript",
      "Next.js",
      "Express",
      "MongoDB",
      "Tailwind"
    ],
    "short_description": "A production-ready full-stack TypeScript web application for the Computer Club, Department of CSE, Netrokona University.",
    "featured": true,
    "image": [
      "https://i.ibb.co/yJL0gfV/NEUCC.png"
    ],
    "githubUrl": "https://github.com/Najmul-Huda70/neucc/blob/main/README.md"
  },
  {
    "_id": "6a7d4f06475e9ed9ffd1748d",
    "title": "2nd Home — Mess Management System",
    "category": "web-development",
    "status": "live",
    "year": 2026,
    "type": "personal",
    "tags": [
      "Next.js",
      "Express",
      "PostgreSQL",
      "TypeScript"
    ],
    "short_description": "A modern, full-stack, automated mess management web application for bachelor occupants, students, and hostel boarders.",
    "featured": true,
    "image": [],
    "githubUrl": "https://github.com/Najmul-Huda70/2nd-Home"
  }
] as Work[];

export const PORTFOLIO_SKILLS: SkillItem[] = [
  {
    "_id": "6a603fb317c95ea546eca8ea",
    "name": "Express.js",
    "category": "Backend",
    "percentage": 82,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a604b49a47bf15925c8e8d6",
    "name": "Next.js API Routes",
    "category": "Backend",
    "percentage": 70,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a604bc7a47bf15925c8e8d7",
    "name": "Node.js",
    "category": "Backend",
    "percentage": 92,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a608d8eb695541f505c1573",
    "name": "MongoDB",
    "category": "Backend",
    "percentage": 90,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a608d718a7ed6dc2f392b1c",
    "name": "MySQL",
    "category": "Backend",
    "percentage": 74,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a6049b9773b104135577fdd",
    "name": "HTML",
    "category": "Frontend",
    "percentage": 95,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a6049e7773b104135577fde",
    "name": "CSS",
    "category": "Frontend",
    "percentage": 90,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a604a07a47bf15925c8e8d4",
    "name": "JavaScript (ES6+)",
    "category": "Frontend",
    "percentage": 80,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a604ac5773b104135577fe0",
    "name": "NEXT.JS",
    "category": "Frontend",
    "percentage": 83,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a603f60ba740ce563fbbe17",
    "name": "React.js",
    "category": "Frontend",
    "percentage": 88,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a608c98b695541f505c1572",
    "name": "C",
    "category": "Language",
    "percentage": 92,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a608de38a7ed6dc2f392b1d",
    "name": "TypeScript",
    "category": "Language",
    "percentage": 65,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a608cd17619ad991c002361",
    "name": "JavaScript",
    "category": "Language",
    "percentage": 80,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a608c85b695541f505c1571",
    "name": "C++",
    "category": "Language",
    "percentage": 92,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a608e4fb695541f505c1574",
    "name": "Git & GitHub",
    "category": "Tools",
    "percentage": 85,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a608e948a7ed6dc2f392b1e",
    "name": "VS Code",
    "category": "Tools",
    "percentage": 90,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a608eb9b31f8aaa9453c5b0",
    "name": "Figma",
    "category": "Tools",
    "percentage": 80,
    "icon": "code",
    "subtitle": "",
    "order": 0
  },
  {
    "_id": "6a608f468a7ed6dc2f392b1f",
    "name": "Agentic AI",
    "category": "Tools",
    "percentage": 78,
    "icon": "code",
    "subtitle": "",
    "order": 0
  }
] as SkillItem[];

export const PORTFOLIO_EDUCATIONS: EducationItem[] = [
  {
    "_id": "6a608ae1b695541f505c1570",
    "degree": "B.Sc in Computer Science & Engineering",
    "institution": "Netrokona University , Netrokona",
    "fieldOfStudy": "",
    "period": "2022 - running",
    "description": "",
    "grade": "",
    "order": 0
  },
  {
    "_id": "6a60d9210cc65ffbd08c6b2b",
    "degree": "Higher School Certificate (HSC)",
    "institution": "Royal Media College , Mymenshingh",
    "fieldOfStudy": "Science",
    "period": "2019 - 2020",
    "description": "",
    "grade": "",
    "order": 0
  }
] as EducationItem[];

export const PORTFOLIO_EXPERIENCES: ExperienceItem[] = [] as ExperienceItem[];

export const PORTFOLIO_CERTIFICATES: CertificateItem[] = [
  {
    "_id": "6a907d15d81151aca1389ac3",
    "title": "Complete Web Development Course",
    "issuer": "Programming Hero",
    "issueDate": "1 August 2026",
    "credentialUrl": "https://drive.google.com/file/d/16A1pg66IlPnvcxPCzt1BWhEgQkvXx-QE/view?usp=sharing",
    "credentialId": "",
    "image": "",
    "description": "Full-stack web development training covering HTML, CSS, JavaScript, React.js, Next.js, Node.js, Express.js, and MongoDB, with AI-powered development practices.",
    "order": 0
  }
] as CertificateItem[];

export const PORTFOLIO_BLOGS: BlogPost[] = [
  {
    "_id": "6a63421c888bb390ff16dddf",
    "title": "Turning GitHub READMEs into a live blog — without a database",
    "category": "web-development",
    "excerpt": "While building my portfolio, I kept running into the same annoying loop: I'd write a project's README.md on GitHub, then copy-paste a version of the same write-up into MongoDB so it could show up on my website. Two sources of truth for the same content — and every time I updated one, I'd forget to update the other.\r\n\r\nThe fix ended up being the most interesting part of the whole build: stop storing content in the database at all. Store the GitHub URL, and fetch the markdown live.",
    "content": "# Turning GitHub READMEs into a live blog — without a database\n\nWhile building my portfolio, I kept running into the same annoying loop: I'd\nwrite a project's `README.md` on GitHub, then copy-paste a version of the\nsame write-up into MongoDB so it could show up on my website. Two sources of\ntruth for the same content — and every time I updated one, I'd forget to\nupdate the other.\n\nThe fix ended up being the most interesting part of the whole build: **stop\nstoring content in the database at all. Store the GitHub URL, and fetch the\nmarkdown live.**\n\n## The idea\n\nInstead of a `content` field in my `Work` or `BlogPost` document, I just\nstore a `sourceUrl` — a normal `github.com/.../blob/...` link to a README.\nWhen the portfolio renders that project or post, it:\n\n1. Converts the GitHub `blob` URL into a raw content URL\n2. Fetches the raw markdown at request time\n3. Optionally pulls out just the section it needs (like an \"Overview\" or\n   \"Features\" heading)\n4. Renders it as HTML on the page\n\nThat's it. Update the README on GitHub, and the portfolio reflects it on\nthe next request — no redeploy, no database write, no second copy of the\ncontent to maintain.\n\n## The code\n\nThe core of it is two small functions.\n\n**Converting a GitHub blob URL to a raw URL**, since `github.com` pages are\nHTML wrappers around the actual file — you need the `raw.githubusercontent.com`\nversion to fetch plain markdown:\n\n```typescript\nexport function toRawGithubUrl(url: string): string {\n  const u = new URL(url);\n  if (u.hostname === \"raw.githubusercontent.com\") return url;\n\n  if (u.hostname === \"github.com\") {\n    const parts = u.pathname.split(\"/\").filter(Boolean);\n    const [user, repo, blob, branch, ...fileParts] = parts;\n    if (blob === \"blob\") {\n      return `https://raw.githubusercontent.com/${user}/${repo}/${branch}/${fileParts.join(\"/\")}`;\n    }\n  }\n  throw new Error(\"Unrecognized GitHub URL format\");\n}\n```\n\n**Extracting just one section of a README**, so a project card can show\nonly the \"Overview\" heading instead of the entire file:\n\n```typescript\nexport function extractSection(markdown: string, heading: string): string {\n  const lines = markdown.split(\"\\n\");\n  const startIdx = lines.findIndex((l) => l.trim() === heading);\n  if (startIdx === -1) return markdown;\n\n  const level = heading.match(/^#+/)?.[0].length ?? 2;\n  let endIdx = lines.length;\n  for (let i = startIdx + 1; i < lines.length; i++) {\n    const m = lines[i].match(/^#+/);\n    if (m && m[0].length <= level) {\n      endIdx = i;\n      break;\n    }\n  }\n  return lines.slice(startIdx, endIdx).join(\"\\n\");\n}\n```\n\nThe heading-level check is the part I like most — it stops at the next\nheading of the *same or higher* level, so a `## Overview` section correctly\nincludes any `### Subsection` underneath it, but stops as soon as another\n`##` heading starts.\n\n## Why this felt worth it\n\n- **One source of truth.** The README is already the natural place to\n  document a project. Now it's the *only* place.\n- **Git history for free.** Every edit to my project write-ups is\n  version-controlled, without me building any of that myself.\n- **Zero-friction updates.** Fix a typo in a README on my phone through\n  GitHub's web editor, and it's live on the portfolio on the next page load.\n- **The database stays tiny.** `Work` and `BlogPost` documents only hold\n  metadata (title, tags, category, `sourceUrl`) — the heavy content lives\n  where it's actually authored.\n\n## Trade-offs I'm accepting\n\nNothing is free, and I want to be honest about the parts of this that need\ncare:\n\n- **Every page render is a live fetch** to `raw.githubusercontent.com`\n  unless I add caching (Next.js `fetch` with `revalidate` handles this\n  well for me).\n- **GitHub's rate limits** apply to unauthenticated raw fetches — fine for\n  a personal portfolio's traffic, but something to watch if traffic grows.\n- **No offline fallback** if GitHub is down, though for a low-traffic\n  personal site that risk is acceptable.\n- **Markdown → HTML still needs a renderer** on the frontend (I'm using a\n  markdown-to-HTML library rather than writing my own parser).\n\n## What's next\n\nThe next step is caching fetched markdown at build/revalidate time so\nproject pages don't hit GitHub on every single visitor, and adding a\nfallback that shows the last successfully fetched version if a request\nfails. But even in its current, simple form, this pattern removed an\nentire category of \"forgot to update the database\" bugs from my workflow —\nand that's exactly the kind of problem worth solving once, structurally,\ninstead of remembering to do it manually every time.\n\n[more details](https://markdown-tools.com/react-markdown)\n",
    "coverImage": "https://i.ibb.co/JWcxWYc9/github-markdown.png",
    "tags": [
      "Github",
      "Next.js",
      "CSS",
      "MongoDB"
    ],
    "readTime": "10 min read",
    "published": true,
    "featured": true,
    "sourceUrl": "https://github.com/Najmul-Huda70/Blogs/blob/main/Turning%20GitHub%20READMEs%20into%20a%20live%20blog.md",
    "publishedAt": "2026-07-24T10:44:44.224Z",
    "updatedAt": "2026-07-24T10:52:47.990Z"
  },
  {
    "_id": "6a624f195b053b5f5ac0eae9",
    "title": "Cross-Domain Auth in Production Issue Solution",
    "category": "web-development",
    "excerpt": "NEUCC project deploys its frontend and backend on separate domains — the frontend on Vercel, the backend on Render. That split is great for scaling and separation of concerns, but it turns something as simple as \"log the user in\" into a much harder problem: browsers are deliberately strict about sharing cookies across domains, and getting that wrong doesn't throw a loud error — it just quietly logs people out.",
    "coverImage": "https://i.ibb.co/b520zqKg/neucc.png",
    "tags": [
      "Next.js",
      "Authentication",
      "JWT",
      "Better Auth",
      "Web Development"
    ],
    "readTime": "5 min read",
    "published": true,
    "featured": true,
    "sourceUrl": "https://github.com/Najmul-Huda70/Blogs/blob/main/Cross-Domain%20Auth%20in%20Production.md",
    "publishedAt": "2026-07-23T17:27:53.343Z",
    "updatedAt": "2026-07-24T11:00:13.110Z",
    "content": "\n# How I Solved Cross-Domain Auth in Production\n \n## Overview\n  \nThis project deploys its frontend and backend on **separate domains** — the frontend on Vercel, the backend on Render. That split is great for scaling and separation of concerns, but it turns something as simple as \"log the user in\" into a much harder problem: browsers are deliberately strict about sharing cookies across domains, and getting that wrong doesn't throw a loud error — it just quietly logs people out.\n\n ## The Challenge\n \n**Getting cross-domain auth right, not just working**\n \nThe frontend (Vercel) and backend (Render) sit on separate domains, so Better Auth's session cookies needed `sameSite: \"none\"`, `secure: true`, and exact trusted origins — the same rule even in local dev. Getting this wrong doesn't error loudly; it just silently logs users out.\n \nThis is the kind of bug that's brutal to debug because everything *looks* fine — no stack trace, no failed request in the network tab that screams \"auth broken.\" The session just doesn't persist, and the user gets bounced back to the login screen for no obvious reason.\n \n**The fix:**\nJWTs signed with `jose` on the Express backend, verified in `proxy.ts` on every protected route — one source of truth for who's logged in, on either domain.\n \nBy moving verification into a single proxy layer instead of scattering `req.user` checks across route handlers, there's now exactly one place that decides whether a request is authenticated — regardless of which domain it originated from.\n\n \n## Result\n \n- Sessions persist reliably across the Vercel ↔ Render boundary, in both local dev and production.\n- One centralized verification point (`proxy.ts`) instead of duplicated auth checks per route.\n- No more silent logouts caused by mismatched cookie attributes.\n  \n## Key Takeaways\n \n- Cross-domain cookies need `sameSite: \"none\"` **and** `secure: true` together — one without the other fails silently.\n- Trusted origins must match *exactly*, including in local development, not just in production config.\n- Centralizing token verification in one middleware layer beats scattering auth checks across handlers — it's the single source of truth for \"who is logged in.\"\n---\n \n",
    "slug": "cross-domain-auth-in-production-issue-solution"
  }
] as unknown as BlogPost[];

export const PORTFOLIO_CATEGORIES: CategoryItem[] = [
  {
    "_id": "6a60901db31f8aaa9453c5b1",
    "type": "work",
    "label": "Web Development",
    "slug": "web-development",
    "description": ""
  },
  {
    "_id": "6a60903bb695541f505c1575",
    "type": "work",
    "label": "App Development",
    "slug": "app-development",
    "description": ""
  },
  {
    "_id": "6a609097b31f8aaa9453c5b2",
    "type": "blog",
    "label": "Problem Solving",
    "slug": "problem-solving",
    "description": ""
  },
  {
    "_id": "6a6090b3b695541f505c1576",
    "type": "blog",
    "label": "Web Development",
    "slug": "web-development",
    "description": ""
  }
] as CategoryItem[];
