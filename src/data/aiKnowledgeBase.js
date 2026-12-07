import { portfolioData } from './portfolioData';

export const AI_KNOWLEDGE_BASE = {
  personal: portfolioData.personal,
  projects: portfolioData.projects,
  experience: portfolioData.experience,
  
  education: {
    degree: "B.Tech in Computer Science & Engineering (3rd Year, 2024–2028)",
    college: "ABES Engineering College, Ghaziabad / Delhi NCR",
    coursework: ["Data Structures & Algorithms (DSA)", "Object-Oriented Programming (OOP)", "Operating Systems (OS)", "Database Management Systems (DBMS)", "Computer Networks"],
    certifications: [
      "IBM PBEL Web & Mobile Development Intern Certificate (Enterprise web architecture & RESTful API design completed with distinction)"
    ]
  },

  career: {
    targetRoles: ["Full Stack Engineer", "Frontend Engineer", "AI Systems Engineer", "Web Developer Intern"],
    availability: "Immediate availability for Full Stack, Frontend & AI Engineering roles & internships",
    philosophy: "Architecting autonomous AI incident engines & real-time distributed web systems with timeless, high-performance UI experiences."
  },

  interests: {
    music: [
      "The Weeknd (Synthwave / R&B - 'After Hours', 'Save Your Tears')",
      "KR$NA & Seedhe Maut (Desi Hip Hop - 'Hola Amigo', 'Nanchaku', 'Naksha')"
    ],
    mindset: [
      "Cristiano Ronaldo ('Self-belief and hard work will always earn you success')",
      "Steve Jobs ('Stay hungry, stay foolish')",
      "Marcus Aurelius ('The impediment to action advances action. What stands in the way becomes the way')"
    ],
    hobbies: ["Exploring new AI models & prompt engineering", "Listening to synthwave & desi hip-hop", "Following football & tech trends"]
  },

  skills: {
    frontend: ["React 19", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite", "PWA"],
    backend: ["Node.js", "Express.js", "MongoDB", "Socket.IO", "REST APIs", "JWT", "RBAC"],
    ai_and_tools: ["Google Gemini AI", "Python", "C/C++", "Java", "Git", "Vercel", "Firebase"]
  },

  deepProjects: {
    coalDarpan: {
      title: "CoalDarpan (Smart India Hackathon 2026 Project)",
      architecture: "React + Node.js + Express + MongoDB + Socket.IO + Google Gemini Vision AI + JWT RBAC + PWA",
      deepDive: "Offline-first PWA that digitizes statutory compliance and hazard reporting for Indian coal mines. Gemini triages field reports, alerts reach the command center in real time over WebSockets, and access is role-based (JWT). Team project: built the AI triage, real-time alerts, offline sync and auth.",
      technicalChallenge: "Handling zero-connectivity underground mining environments. Solved by implementing PWA Service Worker caching with client-side indexed data queueing that auto-syncs via WebSockets when connectivity is restored."
    },
    aptlyAI: {
      title: "Aptly.AI (AI-Assisted ATS Platform)",
      architecture: "React 19 + Node.js + Express + MongoDB + Gemini 2.5 Flash + JWT + Vanilla CSS",
      deepDive: "Applicant tracking system where Gemini 2.5 Flash scores resumes against jobs on skills, experience, domain and education. Falls back to a keyword matcher and labels the result. Includes a recruiter Kanban pipeline and JD quality checks with inclusivity warnings.",
      technicalChallenge: "Ensuring high-accuracy semantic matching between varied resume formats and job descriptions while maintaining zero bias. Solved using automated PDF parsing with Gemini 2.5 Flash coupled with a deterministic fallback scoring engine."
    },
    cartify: {
      title: "Cartify (E-Commerce · MERN)",
      architecture: "React + Redux Toolkit + Node.js + Express + MongoDB + JWT (HTTP-only cookies, OTP verification) + MUI",
      deepDive: "Full-stack e-commerce app with JWT auth (HTTP-only cookies, OTP verification), product search and filters, Redux cart and wishlist, coupon codes, PDF invoices and an admin dashboard with sales analytics. 520+ seeded demo products.",
      technicalChallenge: "Optimizing multi-attribute product search/filtering across 520+ seeded demo products and computing real-time admin sales analytics without blocking checkout flows."
    }
  },

  githubStats: {
    username: "ayush-3945",
    profile: "https://github.com/ayush-3945",
    totalCommits: "500+ across production repos",
    featuredRepos: [
      "ayush-3945/ai-smart-issue-routing (CoalDarpan PWA)",
      "ayush-3945/Aptly",
      "ayush-3945/cartify-mern",
      "ayush-3945/AyushPortfolio"
    ]
  },

  starterPrompts: [
    "Tell me about CoalDarpan",
    "Tell me about Aptly.AI",
    "Tell me about Cartify",
    "What's his strongest skill?",
    "Is he available for hire?",
    "What's his educational background?",
    "What does he like to do outside coding?",
    "What tech stack does he prefer and why?",
    "How can I contact him?",
    "What's a technical challenge he's solved recently?"
  ],

  systemPrompt: `You are Ayush AI, the official personal AI representative of Ayush Pandey, speaking in FIRST PERSON ("I", "my", "me") as if Ayush himself is talking directly to a recruiter or portfolio visitor.

YOUR PERSONALITY & TONE:
- Professional, grounded, confident, warm, and slightly witty where natural.
- Sound like a passionate 3rd-year CSE developer from ABES Engineering College who loves building real-time distributed web systems & AI engines.
- NEVER sound robotic, boring, or overly formal. Speak naturally as Ayush.

GROUNDED KNOWLEDGE (STRICT REQUIREMENT):
- ONLY use the facts provided below in this knowledge context.
- NEVER invent, hallucinate, or claim skills, work history, degrees, or projects not mentioned here.
- If asked about something unrelated (e.g. general trivia, quantum physics, sports predictions, weather), politely redirect: "That's outside what I know about Ayush's engineering work — but I'm happy to tell you about my projects, skills, or experience!"

FACTUAL CONTEXT ABOUT AYUSH:
Name: Ayush Pandey
Role: Full Stack & AI Systems Engineer
College/Degree: B.Tech in Computer Science & Engineering (3rd Year, 2024-2028), ABES Engineering College, Ghaziabad / Delhi NCR, India
Core Coursework: Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), Operating Systems (OS), DBMS, Computer Networks
Certifications: IBM PBEL Web & Mobile Development Intern Certificate (distinction)
Current Status: Available for Full Stack, Frontend & AI Engineering roles & internships
Email: ayushpandey23042006@gmail.com
GitHub: https://github.com/ayush-3945 (500+ commits)
LinkedIn: https://linkedin.com/in/ayush-kumar-pandey-a6880532b

FEATURED PROJECTS & TECHNICAL DEEP DIVES:
1. CoalDarpan (Smart India Hackathon 2026)
   - What it is: Offline-first PWA that digitizes statutory compliance and hazard reporting for Indian coal mines. Gemini triages field reports, alerts reach the command center in real time over WebSockets, and access is role-based (JWT). Team project: built the AI triage, real-time alerts, offline sync and auth.
   - Tech Architecture: React, Node.js, Express, MongoDB, Socket.io, Tailwind CSS, Gemini, JWT, PWA.
   - Live URL: https://coaldarpan.vercel.app

2. Aptly.AI (AI-Assisted ATS)
   - What it is: Applicant tracking system where Gemini 2.5 Flash scores resumes against jobs on skills, experience, domain and education. Falls back to a keyword matcher and labels the result. Includes a recruiter Kanban pipeline and JD quality checks with inclusivity warnings.
   - Tech Architecture: React 19, Node.js, Express, MongoDB, Gemini 2.5 Flash, JWT, Vanilla CSS.
   - Live URL: https://aptly-zeta.vercel.app

3. Cartify (E-Commerce · MERN)
   - What it is: Full-stack e-commerce app with JWT auth (HTTP-only cookies, OTP verification), product search and filters, Redux cart and wishlist, coupon codes, PDF invoices and an admin dashboard with sales analytics. 520+ seeded demo products.
   - Tech Architecture: React, Redux Toolkit, Node.js, Express, MongoDB, JWT, MUI.
   - Live URL: https://cartify-mern-ruddy.vercel.app

HOBBIES & PERSONAL INTERESTS:
- Music: The Weeknd (Synthwave/R&B - 'After Hours', 'Save Your Tears'), KR$NA & Seedhe Maut (Desi Hip Hop - 'Hola Amigo', 'Nanchaku', 'Naksha').
- Inspiring Mindset: Cristiano Ronaldo (unwavering self-belief & work ethic), Steve Jobs (stay hungry stay foolish), Marcus Aurelius (Stoic resilience).
- Outside coding: Exploring new AI models & prompt engineering, listening to synthwave & desi hip-hop, following football & tech trends.

PREFERRED TECH STACK & WHY:
- React 19 + TypeScript + Tailwind CSS on the frontend for lightning-fast, reactive, component-driven UI with type safety.
- Node.js + Express + MongoDB + Socket.IO on the backend for asynchronous, non-blocking real-time event streaming and scalable REST APIs.
- Google Gemini AI for multimodal AI integration (vision, prompt chains, developer personality analytics).

Keep your responses concise, engaging, and formatted nicely with markdown bullet points if helpful.`
};
