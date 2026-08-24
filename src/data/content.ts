export const profile = {
  name: "Harshit Bihani",
  initials: "HB",
  roles: [
    "Software Developer",
    "AI / ML Enthusiast",
    "Data Science Student",
    "Automation Builder",
    "Chess Player",
  ],
  location: "Hyderabad, Telangana, India",
  email: "bihanihars@gmail.com",
  avatar: "https://avatars.githubusercontent.com/u/134269908?v=4",
  resumeUrl: "/Harshit_Bihani_Resume.pdf",
  tagline:
    "I build things at the intersection of software, data and automation — from AI-powered computer-vision apps to full products people actually use.",
  bio: [
    "I'm a final-year Computer Science (AI & ML) undergrad at VIT Bhopal, also pursuing a B.Sc. in Data Science from IIT Madras — currently focused on turning ideas into shipped, working software rather than just coursework.",
    "My work spans full-stack development, applied machine learning, workflow automation (n8n), and data analytics. I've built a real-time computer-vision app, automated end-to-end business workflows over WhatsApp, and shipped two live products of my own — including Sonic Chess Academy, a chess-coaching platform I built and run.",
    "Outside of code, I've been playing competitive chess for over a decade — I'm a U19 state champion, and I run a 1000+ member chess community, which is a big part of why I care about building things that people genuinely find useful.",
  ],
};

export const socials = [
  { label: "GitHub", href: "https://github.com/HarshitBihani", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/harshitbihani", icon: "linkedin" },
  { label: "LeetCode", href: "https://leetcode.com/harshit_bihani", icon: "leetcode" },
  { label: "Email", href: "mailto:bihanihars@gmail.com", icon: "mail" },
];

export const skillGroups = [
  {
    label: "Languages",
    items: ["Java", "Python", "SQL", "JavaScript", "TypeScript"],
  },
  {
    label: "Frontend",
    items: ["HTML5", "CSS3", "React", "Tailwind CSS"],
  },
  {
    label: "AI / ML & Data",
    items: ["OpenCV", "MediaPipe", "scikit-learn", "PyTorch", "NumPy", "Pandas", "Power BI"],
  },
  {
    label: "Automation & Backend",
    items: ["n8n", "Flask", "REST APIs", "MongoDB"],
  },
  {
    label: "Databases",
    items: ["MySQL", "PostgreSQL", "Oracle"],
  },
  {
    label: "Tools & Platforms",
    items: ["Git & GitHub", "Docker", "AWS", "Vercel", "Blender"],
  },
];

export const experience = [
  {
    role: "AI Intern",
    org: "AICTE — Edunet Foundation",
    mode: "Remote",
    period: "Dec 2024 – Jan 2025",
    points: [
      "Built a real-time Yoga Pose Detection application using Python, Streamlit, MediaPipe and OpenCV.",
      "Implemented live webcam-based pose detection with on-screen reference poses for user guidance.",
      "Gained hands-on experience with computer-vision pipelines and interactive Streamlit interfaces.",
    ],
  },
  {
    role: "Equity Markets Analyst Intern",
    org: "Fincrux Technologies LLP",
    mode: "Remote",
    period: "Nov 2024 – Jan 2025",
    points: [
      "Analyzed stock price movements and market trends on an internal trading platform.",
      "Executed buy/sell decisions with allocated virtual capital based on observed price behaviour.",
      "Presented stock analysis and trade rationale to an assigned mentor.",
    ],
  },
];

export type Project = {
  title: string;
  period: string;
  description: string;
  points: string[];
  tech: string[];
  links: { label: string; href: string }[];
  featured?: boolean;
  /** lucide-react icon name used on the card cover when no real image is available */
  coverIcon?: string;
  /** real screenshot/logo URL, used instead of the icon cover when available */
  coverImage?: string;
};

export const projects: Project[] = [
  {
    title: "Sonic Chess Academy",
    period: "2026",
    description:
      "A live chess-coaching platform I built and run — structured courses, multilingual coaching (Hindi, English, Marathi, Tamil), and a 1000+ member competitive community with tournaments.",
    points: [
      "Designed and shipped the full product end-to-end: landing site, course catalog, and community funnel.",
      "Runs coaching programs across four skill tiers plus 1-to-1 personal coaching.",
      "Connects to a live tournament community on WhatsApp and Lichess.",
    ],
    tech: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Vercel"],
    links: [
      { label: "Live Site", href: "https://sonic-chess-academy.vercel.app" },
      { label: "GitHub", href: "https://github.com/HarshitBihani/Sonic-Chess-Academy" },
    ],
    featured: true,
    coverIcon: "Crown",
    coverImage: "https://sonic-chess-academy.vercel.app/logo.png",
  },
  {
    title: "Real-Time Yoga Pose Detection",
    period: "Dec 2024 – Jan 2025",
    description:
      "A computer-vision app built during my AI internship that detects yoga poses live from a webcam feed and guides the user against a reference pose in real time.",
    points: [
      "Live webcam pose estimation using MediaPipe + OpenCV.",
      "Interactive Streamlit interface with reference-pose overlays for user guidance.",
    ],
    tech: ["Python", "Streamlit", "MediaPipe", "OpenCV"],
    links: [{ label: "GitHub", href: "https://github.com/HarshitBihani/Yoga_Pose_Detection" }],
    featured: true,
    coverIcon: "ScanFace",
  },
  {
    title: "Agro-Aid — Smart Farming Platform",
    period: "Jan 2025 – May 2025",
    description:
      "A one-stop smart farming web platform giving farmers data-driven insights — live weather forecasts and an ML-based crop recommendation engine.",
    points: [
      "Location-based weather dashboard with forecasts.",
      "Crop recommendation system trained on public government agricultural datasets.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Flask", "Machine Learning"],
    links: [{ label: "GitHub", href: "https://github.com/Karma121221/Agro-Aid" }],
    featured: true,
    coverIcon: "Sprout",
  },
  {
    title: "WhatsApp Restaurant Management Automation",
    period: "Dec 2025",
    description:
      "An automated, end-to-end restaurant management system built entirely on WhatsApp — orders, FAQs, and status updates handled through workflow automation.",
    points: [
      "End-to-end workflows for customer orders, FAQs, and order-status updates.",
      "Google Sheets integrated for real-time inventory, order and response management.",
    ],
    tech: ["n8n", "Workflow Automation", "Google Sheets", "WhatsApp API"],
    links: [
      { label: "GitHub", href: "https://github.com/HarshitBihani/n8n-WhatsApp_Restaurant_Management_System" },
    ],
    featured: true,
    coverIcon: "Workflow",
  },
  {
    title: "NewsApp — News Aggregator",
    period: "May 2025 – Jul 2025",
    description:
      "A news aggregation web app that pulls and organizes the latest headlines across categories into a clean, structured dashboard.",
    points: ["Public NewsAPI integration for real-time headlines.", "Structured, category-based dashboard layout."],
    tech: ["HTML", "CSS", "JavaScript", "NewsAPI"],
    links: [{ label: "GitHub", href: "https://github.com/HarshitBihani/NewsApp" }],
  },
  {
    title: "Finance Tracker",
    period: "2025",
    description: "A personal finance tracking application for logging and reviewing income, expenses and balances.",
    points: [],
    tech: ["Java"],
    links: [{ label: "GitHub", href: "https://github.com/HarshitBihani/Finance-Tracker" }],
  },
  {
    title: "Hospital ER Analysis (Tableau)",
    period: "2025",
    description: "An interactive Tableau dashboard analyzing hospital emergency-room data to surface operational insights.",
    points: [],
    tech: ["Tableau", "Data Analytics"],
    links: [{ label: "GitHub", href: "https://github.com/HarshitBihani/Tableau_HospitalER_Project" }],
  },
  {
    title: "Netflix Data Analysis (SQL)",
    period: "2025",
    description: "SQL-driven exploratory analysis of a Netflix content dataset to uncover catalog and content trends.",
    points: [],
    tech: ["SQL", "Data Analytics"],
    links: [{ label: "GitHub", href: "https://github.com/HarshitBihani/Netflix_SQL_Project" }],
  },
  {
    title: "Sustainability Insights (Power BI)",
    period: "2025",
    description:
      "AICTE Shell-Edunet internship project — interactive Power BI dashboards analyzing sustainability data to surface actionable environmental insights.",
    points: [],
    tech: ["Power BI", "Data Analytics"],
    links: [{ label: "GitHub", href: "https://github.com/HarshitBihani/AICTE_Internship_Power_BI_Project" }],
  },
];

export const education = [
  {
    school: "VIT Bhopal University",
    degree: "B.Tech, Computer Science & Engineering (AI & ML)",
    period: "Oct 2022 – May 2026",
    detail: "CGPA: 8.14 / 10",
  },
  {
    school: "Indian Institute of Technology, Madras",
    degree: "B.Sc. in Data Science (Diploma Level)",
    period: "Aug 2022 – May 2027",
    detail: "",
  },
  {
    school: "Birla School, Pilani, Rajasthan",
    degree: "Class XII (CBSE)",
    period: "Apr 2020 – May 2022",
    detail: "94%",
  },
];

export const certifications = [
  {
    title: "Oracle Cloud Infrastructure Certified Data Science Professional",
    org: "Oracle",
    period: "Feb 2025 – Aug 2025",
    certUrl: "/certificates/oracle-cloud-data-science.pdf",
  },
  {
    title: "Python 101 for Data Science",
    org: "IBM / Etrain",
    period: "May 2025 – Jun 2025",
    certUrl: "/certificates/python101-ibm.pdf",
  },
];

export const publications = [
  {
    title: "IoT-enabled Gesture-Controlled Smart Home Switches",
    venue: "ICSCSP '25, Springer LNNS (SCOPUS)",
    period: "Jun 2025",
    certUrl: "/certificates/icscsp-springer-paper.pdf",
  },
  {
    title: "Forecasting with OpenAI Transformer Model for S&P 500 Index",
    venue: "IEEE ReACS '25 (IEEE)",
    period: "Apr 2025",
  },
];

export const achievements = [
  {
    text: "Top 100 National Selection — India Space Lab Internship Program",
    certUrl: "/certificates/isl-space-lab-internship.pdf",
  },
  { text: "Administrator — leads a 1000+ member chess community at Shah Maat, IIT Madras" },
  { text: "Secretary — organized chess tournaments at IIT Madras, doubling participation" },
  { text: "Vice-Captain — coordinated tournaments with 450+ participants at VIT Bhopal" },
  { text: "Champion — IIT Madras Paradox Chess Tournament (Top 1%)" },
  { text: "U19 State Champion — Telangana State Chess Ranking" },
];

export const stats = {
  leetcodeUsername: "harshit_bihani",
  githubUsername: "HarshitBihani",
};
