import {
  Trophy,
  Cpu,
  Shield,
  Mic,
  Users,
  Code,
  Wifi,
  FileText,
  Award,
  GraduationCap,
  Swords,
  Box,
  Layout,
  Globe,
  MonitorPlay,
} from "lucide-react";

export const profileData = {
  name: "Er.Prajjwal Adhikari",
  title: "Engineering Innovation & Executive Leadership.",
  subtitle:
    "Registered Computer Engineer (NEC) | IoT Architect | 3x Hackathon Champion | Former President, United Tech Club.",
  bio: "I operate at the intersection of hardware precision and organizational scaling. As a Registered Computer Engineer in Nepal, I have dedicated my career to building low-cost, high-impact IoT solutions—most notably my published research on NFC-integrated Smart Canteens. Beyond the code, I am a seasoned leader who has navigated the full lifecycle of student-led innovation as the former President of the United Tech Club. My mission is to engineer systems that are technically robust and leadership structures that are human-centric.",
  email: "prajjwal@example.com",
  socials: {
    linkedin: "https://www.linkedin.com/in/prajjwal-adhikari-344993167/",
    instagram: "https://www.instagram.com/prajjwal_live/",
    github: "https://github.com/prajjwallive",
  },
  links: {
    publication: "https://www.nepjol.info/index.php/juem/article/view/84863", // Replace with real publication link
    necRegistry: "https://register.nec.gov.np/Account/Login?ReturnUrl=%2FHome", // Replace with NEC verify link
  }
};

export const navLinks = [
  { label: "Core", href: "/" },
  { label: "Lab", href: "/lab" },
  { label: "Stage", href: "/stage" },
  { label: "Contact", href: "/contact" },
];

export const githubProjects = [
  {
    id: "smart-canteen",
    category: "IoT/Hardware",
    title: "Project Alpha: Smart Canteen System",
    tagline: "IoT/NFC Architecture",
    description: "The Problem: Inefficient, manual meal-tracking systems in large institutions leading to food waste and data leakage.\n\nThe Solution: An end-to-end IoT ecosystem using ESP32 microcontrollers and NFC/RFID authentication.\n\nImpact: Published research showcasing a 30% increase in operational efficiency and 100% transparency in meal distribution logs.",
    repo: "https://github.com/prajjwallive/smart-canteen",
    tech: ["Embedded C++", "NFC Protocols", "Firebase/SQL", "Web Dashboard"],
    image: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=800&auto=format&fit=crop",
    icon: Cpu,
  },
  {
    id: "cansat",
    category: "IoT/Hardware",
    title: "Project Beta: The CanSat \"Orbit\"",
    tagline: "BIC Hackathon 4.0 Winner",
    description: "The Mission: To design a sub-orbital satellite prototype capable of real-time atmospheric telemetry.\n\nEngineering: Built on a Python framework for rapid sensor data processing. Integrated pressure, temperature, and GPS modules with a 433MHz radio link for ground station communication.\n\nSuccess: Secured the 1st Place title at BIC Hackathon 4.0 by demonstrating the most stable data-packet recovery under simulated flight conditions.",
    repo: "https://github.com/prajjwallive/cansat",
    tech: ["Python", "Telemetry", "Sensors", "RF 433MHz"],
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    icon: Wifi,
  },
  {
    id: "sign2speech",
    category: "AI/ML",
    title: "Project Gamma: Sign2Speech",
    tagline: "AI Accessibility (Hackathon V.3)",
    description: "Vision: Breaking communication barriers for the speech-impaired.\n\nDevelopment: Utilized Python and Computer Vision (OpenCV) to map hand gestures to high-fidelity synthesized speech. This project secured the Runner-Up position in Hackathon V.3.",
    repo: "https://github.com/prajjwallive/Sign2Speech",
    tech: ["Python", "Computer Vision (OpenCV)", "AI", "Speech Synthesis"],
    image: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?q=80&w=800&auto=format&fit=crop",
    icon: MonitorPlay,
  },
  {
    id: "tvms",
    category: "Full-Stack",
    title: "TVMS Dashboard",
    tagline: "Temple Visitor Management System",
    description: "A real-world utility dashboard bridging traditional management with modern infrastructure. Engineered with high-performance routing and dynamic client-side filtering.",
    repo: "https://github.com/prajjwallive/tvms",
    tech: ["PHP", "SQL", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    icon: Layout,
  },
  {
    id: "utech",
    category: "Full-Stack",
    title: "U-tech Core",
    tagline: "Club Infrastructure Hub",
    description: "The foundational project from my early tech journey, establishing club infrastructure. Showcases a growth trajectory from basic interfaces to complex, unified architectures.",
    repo: "https://github.com/prajjwallive/utech-website",
    tech: ["HTML/CSS", "JavaScript", "Foundation"],
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop",
    icon: Globe,
  },
];

export const hackathonTrophies = [
  {
    version: "BIC 4.0",
    title: "BIC Hackathon 4.0 Winner",
    project: "The CanSat 'Orbit'",
    repo: "https://github.com/prajjwallive/cansat",
    year: "2024",
  },
  {
    version: "V.3",
    title: "Hackathon V.3 Runner-Up",
    project: "Sign2Speech AI",
    repo: "https://github.com/prajjwallive/Sign2Speech",
    year: "2023",
  },
  {
    version: "V.2",
    title: "Hackathon V.2 Winner",
    project: "IoT Automation",
    repo: "https://github.com/prajjwallive/smart-canteen",
    year: "2022",
  },
];

export const signalSkills = [
  {
    category: "Core Engineering",
    description: "IoT System Design, Circuit Prototyping (ESP32/Arduino), Computer Architecture, Nepal Engineering Council Standards.",
    strength: 5
  },
  {
    category: "Software & AI",
    description: "Python (Advanced Prototyping), C/C++, PHP/SQL, Manual & Automated Web Testing.",
    strength: 4
  },
  {
    category: "Strategic Leadership",
    description: "Public Speaking (Toastmasters Certified), Budget Management, Team Dynamics, Crisis Management.",
    strength: 5
  },
  {
    category: "Discipline",
    description: "4th DAN Black Belt & 1st POOM. This martial arts foundation dictates my professional ethos: Patience, Precision, and Perseverance.",
    strength: 5
  },
];

export const toastmastersData = {
  title: "The Leadership Chronicles",
  badge: "Toastmasters Certified",
  videoId: "dQw4w9WgXcQ", // YouTube Video ID placeholder
  roles: [
    {
      title: "Chitwan Landmark Toastmasters | VP of Education",
      period: "July 2025 – Present",
      description: "The Mission: Currently overseeing the educational progress of the club. I am responsible for the \"Pathways\" curriculum, ensuring every member meets their public speaking and leadership goals.\nLeadership Style: Data-driven mentorship—tracking member progress through a structured feedback loop to ensure 100% goal achievement."
    },
    {
      title: "United Tech Club | Former President",
      period: "May 2024 – Feb 2025",
      description: "The Tenure: Steered the club through its most active year, managing a multi-tiered executive board and overseeing a community of 300+ aspiring engineers.\nLegacy: Pioneered the \"Tech-Innovation Pipeline,\" connecting junior students with industry mentors. Managed the club's annual budget, event logistics for major hackathons, and strategic growth initiatives."
    },
  ],
  gallery: [
    "https://images.unsplash.com/photo-1475721025505-c96821361c47?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=600&auto=format&fit=crop",
  ],
};

export const technicalArchive = [
  {
    title: "Smart Canteen System for Nepalese Institutions",
    type: "Publication",
    date: "2023",
    description: "Published research showcasing a 30% increase in operational efficiency via NFC-integrated Smart Canteens.",
    link: "#"
  },
  {
    title: "NFC Protocols & Embedded C++ Validation",
    type: "Certification",
    date: "2024",
    description: "Hardware level authentication mechanisms and data structures.",
    link: "#"
  },
  {
    title: "Martial Arts: 4th DAN Black Belt & 1st POOM",
    type: "Discipline",
    date: "2021",
    description: "My martial arts foundation dictates my professional ethos: Patience, Precision, and Perseverance.",
    link: "#"
  },
];

export const gitLogs = [
  "> git log --oneline -n 5",
  "a1b2c3d (HEAD -> main) feat(lab): deployed CanSat sub-orbital telemetry sync",
  "4f5e6d7 fix(iot): resolve ESP32 NFC/RFID database read/write latency",
  "8a9b0c1 refactor(sign2speech): map hand gestures via OpenCV models",
  "2d3e4f5 feat(core): architect \"Tech-Innovation Pipeline\" structures",
  "1a2b3c4 docs(hardware): compile BOM for BIC Hackathon 4.0 prototype",
];
