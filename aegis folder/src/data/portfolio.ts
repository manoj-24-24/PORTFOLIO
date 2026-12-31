export type SkillGroup = {
  category: string;
  skills: string[];
};

export type Project = {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl: string;
  liveLabel?: string;
};

export type Repository = {
  name: string;
  description: string;
  technologies: string[];
  url: string;
};

export type AchievementItem = {
  title: string;
  description?: string;
  image?: string;
  images?: string[];
};

export type CtfKind = "badge" | "room";

export type CtfEntry = {
  title: string;
  kind: CtfKind;
  description: string;
  image: string;
  url: string;
  earned?: string;
  duration?: string;
  learners?: string;
  players?: string;
  skills: string[];
};

export type CtfAccent = "cyan" | "emerald" | "purple";

export type SecuritySeverity = "Critical" | "High" | "Medium";

export type SecurityEvidence = {
  image: string;
  caption: string;
};

export type SecurityFinding = {
  title: string;
  target: string;
  severity: SecuritySeverity;
  summary: string;
  fix: string;
  techniques: string[];
  evidence: SecurityEvidence[];
};

export type CtfPlatform = {
  id: string;
  name: string;
  tagline: string;
  blurb: string;
  accent: CtfAccent;
  platformUrl: string;
  placeholder: string;
  handle?: string;
  profileUrl?: string;
  entries: CtfEntry[];
};

export type Portfolio = {
  name: string;
  title: string;
  typedRoles: string[];
  profileImage: string;
  aboutHeadline: string;
  about: string;
  location: string;
  education: string;
  linkedinUrl: string;
  githubUrl: string;
  resumeUrl: string;
  email: string;
  contact: {
    name: string;
    email: string;
    subjectPlaceholder: string;
    messagePlaceholder: string;
  };
  stats: Array<{
    value: string;
    label: string;
  }>;
  skills: SkillGroup[];
  certifications: AchievementItem[];
  achievements: AchievementItem[];
  ctfPlatforms: CtfPlatform[];
  securityFindings: SecurityFinding[];
  featuredProduct: {
    name: string;
    role: string;
    image: string;
    appUrl: string;
    documentUrl: string;
    description: string;
    highlights: string[];
  };
  documentation: {
    title: string;
    tagline: string;
    description: string;
    fileUrl: string;
    fileName: string;
    meta: string[];
    contents: string[];
  };
  projects: Project[];
  repositories: Repository[];
};

export const portfolio: Portfolio = {
  name: "Manoj K",
  title: "Web Developer & Cybersecurity Developer",
  typedRoles: [
    "BCA Student",
    "Cybersecurity Learner",
    "Web dev",
    "Ethical Hacking Enthusiast"
  ],
  profileImage:
    "/profile.png",
  aboutHeadline:
    "Security-focused full-stack developer crafting intelligent, resilient, and production-ready digital systems.",
  about:
    "I am Manoj K, a BCA student at Bangalore University building modern web applications and growing strong cybersecurity skills. My focus is creating secure, fast, and visually polished digital experiences while learning ethical hacking, web security, and network protection.",
  location: "Bangalore, India",
  education: "BCA Student, Bangalore University",
  linkedinUrl: "https://www.linkedin.com/in/manoj-k-8883b4381",
  githubUrl: "https://github.com/manoj-24-24",
  resumeUrl: "/Resume.pdf",
  email: "moogle.2416@gmail.com",
  contact: {
    name: "Manoj K",
    email: "moogle.2416@gmail.com",
    subjectPlaceholder: "Project, internship, or collaboration",
    messagePlaceholder: "Tell me about your requirement..."
  },
  stats: [
    { value: "12+", label: "Technologies" },
    { value: "5+", label: "Portfolio Projects" },
    { value: "3", label: "Cyber Domains" }
  ],
  skills: [
    {
      category: "Frontend",
      skills: ["HTML", "CSS", "JavaScript", "React"]
    },
    {
      category: "Backend",
      skills: ["Node.js", "php", "MongoDB", "MySQL"]
    },
    {
      category: "Cybersecurity",
      skills: [
        "Ethical Hacking",
        "Linux",
        "Web Security",
        "Network Security",
        "Penetration Testing"]
    },
    {
        category: "Pogramming",
        skills: [
          "c",
        "java",
        "python",
        "MYSQL",
        "mongo db", 
        "DSA in C", 
        "php"
        ]
    }
  ],
  certifications: [
    {
      title: "Google Cybersecurity Professional Certificate",
      description: "Professional cybersecurity learning milestone.",
      image: "/certifications/cert.jpg"
    }
  ],
  achievements: [
    {
      title: "Founder Talks: Journey to Entrepreneur",
      description: "Pitched my idea, Aegis Guard, to the CEDAT community on MG Road.",
      images: [
        "/founder talks/6174997863444714214.jpg",
        "/founder talks/6174997863444714215 (1).jpg"
      ]
    },
    {
      title: "WinterHacks",
      description: "WinterHacks certificate.",
      image: "/achievements/winter-hacks-certificate.png"
    },
    {
      title: "Participated AND Won in IDEATHON in THE NATIONAL COLLEGE 2025",
      description: "Developed a QR safety scanner(QR SHIELD) which will tell whether QR code is safe or not",
      image: "/achievements/W2.JPG"
    },
    {
      title: "Participated AND Won in another STARTUP AT MES in 2026  ",
      description: "Again proposed same QR SHIELD MVP at STAGE-2 .",
      image: "/achievements/W4.jpg"
    },
    {
      title: "Joined hackathon-style coding IN RAMAIAH INSTITUTE OF TECHNOLOGY in 2026",
      description: "Collaborative coding with Deep Backend and Frontend.",
      image: "/achievements/part2.jpg"
    },
  
  {
      title: "Participated Startup - Spark in ATRIA COLLEGE in 2026",
      description: "This time proposed a new secure chat communication app known as AEGIS GUARD.",
      image: "/achievements/part1.png"
    },
   
  {
      title: "Participated IDEATHON in ABBS college in 2026",
      description: "Third Time proposed QR shield MVP with REAL TIME QUISHING attack Demonstration.",
      image: "/achievements/part3.jpg"
    },
  
    {
      title: "Participated IDEATHON in DAYANAND SAGAR COLLEGE IN 2026",
      description: "Proposed a financial system manger on the basis of given problem statement",
      image: "/achievements/part4.jpg"
    }
  
 
 
 
 
 
 
  ],
  ctfPlatforms: [
    {
      id: "tryhackme",
      name: "TryHackMe",
      tagline: "Guided rooms & learning paths",
      blurb:
        "Browser-based, gamified security training. These are the rooms I have completed on my TryHackMe profile.",
      accent: "cyan",
      platformUrl: "https://tryhackme.com/p/cybermano",
      placeholder: "Completed rooms will appear here.",
      handle: "cybermano",
      profileUrl: "https://tryhackme.com/p/cybermano",
      entries: [
        {
          title: "Security Principles",
          kind: "room",
          description:
            "Learn about the security triad and common security models and principles.",
          image: "/ctf/thm-security-principles.png",
          url: "https://tryhackme.com/room/securityprinciples",
          duration: "90 min",
          learners: "253,815",
          skills: ["CIA Triad", "Security Models", "Risk"]
        },
        {
          title: "Cloud Security Pitfalls",
          kind: "room",
          description:
            "Explore the risks companies face when migrating to the cloud, and learn how to address them in a SOC.",
          image: "/ctf/thm-cloud-security-pitfalls.png",
          url: "https://tryhackme.com/room/cloudsecuritypitfalls",
          duration: "30 min",
          learners: "10,182",
          skills: ["Cloud Security", "SOC", "Cloud Risk"]
        }
      ]
    },
    {
      id: "hackthebox",
      name: "Hack The Box",
      tagline: "Machines, challenges & labs",
      blurb:
        "Offensive-security practice against real, vulnerable machines and CTF-style challenges.",
      accent: "emerald",
      platformUrl: "https://www.hackthebox.com",
      placeholder:
        "Owned machines, challenges and write-ups will be logged here as I clear them.",
      entries: [
        {
          title: "Chronicle Champion",
          kind: "badge",
          description:
            "Hack The Box Academy badge for completing the Security Incident Reporting module - a top 0.5% rarity badge.",
          image: "/ctf/htb-chronicle-champion.png",
          url: "https://academy.hackthebox.com/dashboard",
          earned: "October 16, 2026",
          players: "13,264",
          skills: ["Security Incident Reporting", "Incident Response", "0.5% rarity"]
        },
        {
          title: "Academician",
          kind: "badge",
          description:
            "Hack The Box Academy badge for completing the Introduction to Academy module.",
          image: "/ctf/htb-academician.png",
          url: "https://academy.hackthebox.com/dashboard",
          earned: "July 9, 2026",
          players: "834,476",
          skills: ["Academy Onboarding", "Fundamentals"]
        }
      ]
    },
    {
      id: "letsdefend",
      name: "LetsDefend",
      tagline: "Blue-team SOC & incident response",
      blurb:
        "Defensive security training on a simulated SOC - alerts, log analysis and incident response.",
      accent: "purple",
      platformUrl: "https://letsdefend.io",
      placeholder:
        "SOC alerts, investigations and lessons will be logged here as I complete them.",
      entries: []
    }
  ],
  securityFindings: [
    {
      title: "Weak admin credentials on a live notes portal",
      target: "karansj.42web.io / admin_dashboard.php",
      severity: "High",
      summary:
        "Scripted weak-credential check against the admin panel of a PHP/MySQL notes portal. Two usernames crossed with 49 common passwords (343 attempts) returned a working admin login, and the dashboard rendered with full access. No lockout, throttling or CAPTCHA ever stopped the run, so one dictionary password was the only thing guarding every note in the app.",
      fix:
        "Add rate limiting plus account lockout on the login route, drop the default admin username, and enforce a real password policy (length over complexity, block breached passwords).",
      techniques: [
        "Python scripting",
        "Credential testing",
        "PHP / MySQL",
        "Broken authentication",
        "OWASP A07"
      ],
      evidence: [
        {
          image: "/hacks/bruteforce-terminal.png",
          caption:
            "Kali Linux - script driving the login attempts, 343 combinations, one success and the dashboard HTML returned in full."
        },
        {
          image: "/hacks/admin-login-page.png",
          caption:
            "The exposed admin login panel - reachable straight from the internet with no rate limit in front of it."
        }
      ]
    }
  ],
  featuredProduct: {
    name: "Aegis Guard",
    role: "Builder of Aegis Guard",
    image: "/aegis-logo.png",
    appUrl: "https://aegis-guard-sjfn.onrender.com/",
    documentUrl: "/aegis-guard-document.pdf",
    description:
      "AI powered cybersecurity communication platform featuring secure messaging, phishing detection, cryptographic analysis, steganography inspection, and intelligent threat monitoring.",
    highlights: [
      "Secure communication",
      "Phishing detection",
      "Threat monitoring",
      "Cryptographic analysis"
    ]
  },
  documentation: {
    title: "The paperwork behind the build.",
    tagline: "root@manoj-k:~$ cat project-documentation.pdf",
    description:
      "Every project written up like a case file: the problem, the solution, how it works, and its key capabilities. One PDF, no fluff, no hidden pages.",
    fileUrl: "/project-documentation.pdf",
    fileName: "Manoj-K-Project-Documentation.pdf",
    meta: ["PDF", "6 pages", "604 KB"],
    contents: ["QR Shield", "Aegis Guard", "Password Strength Tool", "Full Stack Dev", "IdeaComm AI"]
  },
  projects: [
    {
      title: "IdeaComm AI",
      description:
        "An AI-powered communication project designed to help people express thoughts or signals clearly and communicate more effectively.",
      image: "/projects/ideacomm-ai.png",
      technologies: ["AI", "Assistive Communication", "Signal Interpretation"],
      githubUrl: "https://github.com/manoj-24-24/IDEACOMMAI.git",
      liveUrl: "https://ideacommai.onrender.com"
    },
    {
      title: "Full Stack Learning Game",
      description:
        "A browser-based learning game I built where players pick a path and clear frontend, backend, cloud and security missions to level up their development skills.",
      image: "/games/frontend-quest.png",
      technologies: ["Web Game", "Frontend", "Interactive Learning"],
      liveUrl:
        "https://play.fifthdoor.com/play/frontend-quest?referrer=share&via=JmbPJQtiSNpv",
      liveLabel: "Play"
    },
    {
      title: "QR Shield",
      description:
        "QR Shield protects users from malicious QR codes and phishing links with real-time scan safety checks.",
      image: "/qr-shield.png",
      technologies: ["React", "Cybersecurity", "URL Safety", "QR Scanner"],
      githubUrl: "https://github.com/manoj-24-24/QR-SHIELD-.git",
      liveUrl: "https://qr-shield-azv5.onrender.com"
    },
    {
      title: "Password Strength Tool",
      description:
        "Password strength tool is used to detect the strength of password with all combination possibilities to keep you secure and safe.",
      image:
        "https://www.shutterstock.com/image-vector/strong-password-icon-set-containing-260nw-2733476921.jpg",
      technologies: ["html", "css", "javascript"],
      githubUrl: "https://github.com/manoj-24-24/PASSWORD-STRENGTH-TOOL.git",
      liveUrl: "https://manoj-24-24.github.io/PASSWORD-STRENGTH-TOOL/"
    },
    {
      title: "MAN-IN-THE-MIDDLE ATTACK",
      description:
        "Stimulating the man in the middle attack process.",
      image:
        "https://www.certified-nets.com/wp-content/uploads/2025/04/Diagram-showing-common-Man-in-the-Middle-Attack-Methods-and-how-MitM-attacks-work-1200x600.jpg.webp",
      technologies: ["html", "css", "js"],
      githubUrl: "https://github.com/manoj-24-24/MITM--DEMONSTRATION.git",
      liveUrl: "https://manoj-24-24.github.io/MITM--DEMONSTRATION/"
    },
    {
      title: "Full Stack Dev",
      description:
        "A class notes hub with three roles - admin, teacher and student. Everyone adds the notes of the day's class, links their GitHub and LinkedIn profiles, and can notify the members who have not contributed yet.",
      image: "/projects/fullstack-dev.png",
      technologies: ["TypeScript", "PostgreSQL", "JavaScript", "Full Stack"],
      githubUrl: "https://github.com/manoj-24-24/fullstackdev.git",
      liveUrl: "https://fullstackdev-afjr.onrender.com"
    }
  ],
  repositories: [
    {
      name: "Password Strength Tool",
      description: "Password strength tool is used to detect the strength of password with all combination possibilities to keep you secure and safe.",
      technologies: ["html", "css", "javascript"],
      url: "https://github.com/manoj-24-24/PASSWORD-STRENGTH-TOOL.git"
    },
    {
      name: "MAN-IN-THE-MIDDLE ATTACK",
      description: "Stimulating the man in the middle attack process.",
      technologies: ["html", "css", "js"],
      url: "https://github.com/manoj-24-24/MITM--DEMONSTRATION.git"
    }
   
  ]
};
