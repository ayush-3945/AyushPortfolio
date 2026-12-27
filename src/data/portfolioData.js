export const portfolioData = {
  personal: {
    name: "Ayush Pandey",
    role: "Full Stack & AI Systems Engineer",
    tagline: "I specialize in architecting autonomous AI incident engines and real-time distributed web systems, while building interactive frontends. My focus is on creating end-to-end digital experiences that are robust, performant, and completely timeless.",
    location: "Ghaziabad / Delhi NCR, India",
    status: "Available for new opportunities",
    email: "ayushpandey23042006@gmail.com",
    web3FormsKey: "731fe9d4-4680-4740-98c3-132ccd3d28ed",
    github: "https://github.com/ayush-3945",
    linkedin: "https://www.linkedin.com/in/ayush-kumar-pandey-a6880532b",
    twitter: "https://x.com/PandeyAyush2304",
    resumeUrl: "/Ayush_Pandey_Resume.pdf"
  },

  songs: [
    {
      title: "After Hours",
      artist: "The Weeknd",
      album: "After Hours",
      duration: "6:01",
      genre: "Synthwave / R&B",
      cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300&auto=format&fit=crop&q=80"
    },
    {
      title: "Save Your Tears",
      artist: "The Weeknd",
      album: "After Hours",
      duration: "3:35",
      genre: "Synthpop",
      cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&auto=format&fit=crop&q=80"
    },
    {
      title: "Hola Amigo",
      artist: "KR$NA ft. Seedhe Maut",
      album: "Time Will Tell",
      duration: "3:18",
      genre: "Desi Hip Hop",
      cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&auto=format&fit=crop&q=80"
    },
    {
      title: "Nanchaku",
      artist: "Seedhe Maut ft. MC Stan",
      album: "Nayaab",
      duration: "3:42",
      genre: "Desi Hip Hop",
      cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=300&auto=format&fit=crop&q=80"
    },
    {
      title: "Naksha",
      artist: "Seedhe Maut",
      album: "Lunch Break",
      duration: "2:54",
      genre: "Desi Hip Hop",
      cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&auto=format&fit=crop&q=80"
    }
  ],

  quotes: [
    { text: "I don't have to show anything to anyone. There is nothing to prove.", author: "CRISTIANO RONALDO" },
    { text: "Your love makes me strong. Your hate makes me unstoppable.", author: "CRISTIANO RONALDO" },
    { text: "Self-belief and hard work will always earn you success.", author: "VIRAT KOHLI" },
    { text: "Stay hungry, stay foolish.", author: "STEVE JOBS" },
    { text: "The impediment to action advances action. What stands in the way becomes the way.", author: "MARCUS AURELIUS" }
  ],

  projects: [
    {
      id: "coal-darpan",
      icon: "🏛️",
      title: "CoalDarpan",
      subtitle: "Smart Issue Routing PWA",
      badge: "COAL MINING COMPLIANCE PWA",
      year: "2026",
      featured: true,
      image: "", // Optional screenshot path, e.g. "./projects/coaldarpan.png"
      description: "Offline-first PWA that digitizes statutory compliance and hazard reporting for Indian coal mines. Gemini triages field reports, alerts reach the command center in real time over WebSockets, and access is role-based (JWT). Team project: I built the AI triage, real-time alerts, offline sync and auth.",
      techStack: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Tailwind CSS", "Gemini", "JWT", "PWA"],
      liveUrl: "https://coaldarpan.vercel.app",
      githubUrl: "https://github.com/ayush-3945/ai-smart-issue-routing"
    },
    {
      id: "aptly-ai",
      icon: "⚡",
      title: "Aptly.AI",
      subtitle: "Clinical Talent Intelligence & ATS Platform",
      badge: "AI-ASSISTED ATS",
      year: "2026",
      featured: true,
      image: "", // Optional screenshot path, e.g. "./projects/aptly.png"
      description: "Applicant tracking system where Gemini 2.5 Flash scores resumes against jobs on skills, experience, domain and education. Falls back to a keyword matcher and labels the result. Includes a recruiter Kanban pipeline and JD quality checks with inclusivity warnings.",
      techStack: ["React 19", "Node.js", "Express", "MongoDB", "Gemini 2.5 Flash", "JWT", "Vanilla CSS"],
      liveUrl: "https://aptly-zeta.vercel.app",
      githubUrl: "https://github.com/ayush-3945/Aptly"
    },
    {
      id: "cartify",
      icon: "🛍️",
      title: "Cartify",
      subtitle: "Full-Stack MERN E-Commerce Platform",
      badge: "E-COMMERCE · MERN",
      year: "2026",
      featured: true,
      image: "", // Optional screenshot path, e.g. "./projects/cartify.png"
      description: "Full-stack e-commerce app with JWT auth (HTTP-only cookies, OTP verification), product search and filters, Redux cart and wishlist, coupon codes, PDF invoices and an admin dashboard with sales analytics. 520+ seeded demo products.",
      techStack: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB", "JWT", "MUI"],
      liveUrl: "https://cartify-mern-ruddy.vercel.app",
      githubUrl: "https://github.com/ayush-3945/cartify-mern"
    }
  ],

  experience: [
    {
      company: "Independent Projects",
      role: "Full-stack developer, personal and team projects",
      period: "2026",
      location: "",
      isLive: false,
      description: "Built and deployed CoalDarpan (offline-first PWA for coal-mine compliance), Aptly.AI (AI-assisted ATS) and Cartify (MERN e-commerce).",
      links: [
        { label: "CoalDarpan", url: "https://coaldarpan.vercel.app" },
        { label: "Aptly.AI", url: "https://aptly-zeta.vercel.app" },
        { label: "Cartify", url: "https://cartify-mern-ruddy.vercel.app" }
      ],
      skills: ["React", "Node.js", "Express", "MongoDB", "Gemini API", "Socket.io"]
    },
    {
      company: "CodeChef ABESEC Chapter",
      role: "PR & Outreach",
      period: "Oct 2025 - Aug 2026",
      location: "GHAZIABAD, IN",
      isLive: false,
      description: "PR & Outreach, Technical Community.",
      skills: ["PR & Outreach", "Technical Community"]
    },
    {
      company: "IBM PBEL, Web & Mobile Development",
      role: "[Virtual internship / Training program]",
      period: "'25",
      location: "",
      isLive: false,
      description: "Completed training in web development, RESTful APIs and databases.",
      skills: ["JavaScript", "REST APIs", "Databases"]
    },
    {
      company: "ABES Engineering College",
      role: "B.Tech in Computer Science & Engineering",
      period: "'24 — '28",
      location: "GHAZIABAD, IN",
      isLive: false,
      description: "Core academic focus: Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Database Management Systems (DBMS), and Computer Networks.",
      skills: ["C/C++", "JAVA", "DSA", "DBMS", "OS", "NETWORKING"]
    }
  ],

  articles: [
    {
      title: "How AI-Powered Smart Governance Can Digitize Offline Processes",
      excerpt: "A reflection on building CoalDarpan — a national hackathon PWA using Google Gemini for image analysis, real-time WebSockets, and role-based dashboards to digitize governance workflows.",
      date: "Aug 2026",
      readTime: "4 min read",
      link: "https://coaldarpan.vercel.app"
    }
  ]
};
