// Portfolio content shared by every app window. Source: Prajjwal's CV.
// Empty strings (email, linkedin, resume) hide the matching buttons until they are filled in.

export const profile = {
    name: 'Prajjwal Adhikari',
    initials: 'PA',
    role: 'Assistant Lecturer · United Technical College',
    email: '',
    github: 'https://github.com/prajjwallive',
    linkedin: 'https://www.linkedin.com/in/prajjwal-adhikari-344993167/',
    facebook: 'https://www.facebook.com/prajjwaladk/',
    instagram: 'https://www.instagram.com/prajjwal_live/',
    resume: '',
    location: 'Chitwan, Nepal',
    education: 'B.E. Computer Engineering, Pokhara University',
    club: 'United Tech Club (President 2024-25)',
    focus: 'Cybersecurity, Networking & Embedded Systems',
    status: 'Assistant Lecturer · UTEC',
    bio: [
        "I'm an Assistant Lecturer at United Technical College and a Computer Engineering graduate from Pokhara University, working across cybersecurity, computer networks, and embedded IoT systems — from Kali Linux security labs to ESP32 firmware and LoRa radios.",
        "After a year building hardware products as an IoT Engineer at Infiniti Tech Labs, I now teach Network & Cyber Security and C Programming. I am also available to lead hands-on workshops, college orientation & intro sessions, and technical classes.",
    ],
};

// Social links shared across desktop icons, mobile screen, About, Contact, and Terminal
export const socials = [
    { id: 'github', label: 'GitHub', handle: '@prajjwallive', href: profile.github, color: '#1f2937' },
    { id: 'linkedin', label: 'LinkedIn', handle: 'prajjwal-adhikari', href: profile.linkedin, color: '#0a66c2' },
    { id: 'facebook', label: 'Facebook', handle: 'prajjwaladk', href: profile.facebook, color: '#1877f2' },
    { id: 'instagram', label: 'Instagram', handle: '@prajjwal_live', href: profile.instagram, color: '#c13584' },
];

// Services and teaching engagements available for hire
export const offerings = [
    {
        id: 'workshops',
        title: 'Hands-on Workshops',
        tag: 'Labs & Bootcamps',
        summary: 'Practical, lab-driven workshops where participants build real hardware or run live security exercises instead of watching slides.',
        topics: ['Cybersecurity & Kali Linux', 'Network Analysis & Defense', 'ESP32, LoRa & Embedded IoT', 'C Programming Foundations'],
    },
    {
        id: 'orientations',
        title: 'Orientation & Intro Sessions',
        tag: 'Colleges & Tech Clubs',
        summary: 'Clear, engaging orientation and introductory talks for incoming engineering students, clubs, and hackathon participants.',
        topics: ['Getting Started in Cybersecurity', 'Computer Engineering Roadmaps', 'IoT & Hardware Prototyping 101', 'Hackathon & Project Prep'],
    },
    {
        id: 'classes',
        title: 'Classes & Technical Training',
        tag: 'Academic & Cohort Courses',
        summary: 'Structured guest lectures, semester courses, and focused technical training for institutions and student cohorts.',
        topics: ['Network & Cyber Security', 'C Programming & Problem Solving', 'Embedded Systems & Microcontrollers', 'Packet Tracer & Network Labs'],
    },
];

export const projects = [
    {
        title: "Smart Canteen Payment System",
        category: "IoT",
        description: "Final year project. An IoT-enabled web platform that automates canteen ordering, billing and cashless payments with ESP32 and PN532 NFC modules, including receipts and email notifications.",
        tags: ["ESP32", "NFC", "Web App", "IoT"],
        link: "",
        source: "",
    },
    {
        title: "Navikam",
        category: "IoT",
        description: "LoRa-based GPS tracking system with geofencing, for monitoring location boundaries and remote tracking. 3rd place at Hack the Future: AI & Open Source.",
        tags: ["LoRa", "LoRaWAN", "GPS", "Embedded"],
        link: "",
        source: "",
    },
    {
        title: "LoRa GPS Tracker",
        category: "IoT",
        description: "Prototype using 433 MHz LoRa for long-range location data, aimed at wildlife monitoring, asset tracking and disaster response. BIC Hackathon V4 winner.",
        tags: ["LoRa", "433 MHz", "GPS", "IoT"],
        link: "",
        source: "",
    },
    {
        title: "LoRaFence",
        category: "IoT",
        description: "A LoRa-based communication system with GSM module integration, built at the KUSOM IS Hackathon.",
        tags: ["LoRa", "GSM", "Embedded"],
        link: "",
        source: "",
    },
    {
        title: "Network Intrusion Detection System",
        category: "Security",
        description: "Machine-learning system that spots anomalies and possible threats in network traffic. Covers preprocessing, feature extraction, comparing several algorithms and visualising model performance.",
        tags: ["Python", "Machine Learning", "Networking"],
        link: "",
        source: "",
    },
    {
        title: "Sign2Speech",
        category: "Computer vision",
        description: "Sign language recognition that turns detected hand gestures into text and speech, for more accessible communication. BIC Hackathon V3 runner-up.",
        tags: ["Python", "OpenCV", "MediaPipe", "Scikit-learn"],
        link: "",
        source: "",
    },
    {
        title: "CanSat",
        category: "Embedded",
        description: "Contributed to a CanSat technology demonstration investigating compact atmospheric sensor platforms for environmental monitoring and data collection. BIC Hackathon V2 runner-up.",
        tags: ["Sensors", "Embedded", "Data collection"],
        link: "",
        source: "",
    },
    {
        title: "No Hassle Traveller",
        category: "Startup",
        description: "A queue management system pitch that made the Top 5 at Startup & Idea Fest 2022.",
        tags: ["Idea pitch", "Queue management"],
        link: "",
        source: "",
    },
];

// tier: 'gold' for first-class results, 'silver' for the rest
export const wins = [
    { tier: 'gold', badge: "Dean's List", event: "Pokhara University", description: "Recognised for outstanding merit in the Computer Engineering degree, 2025." },
    { tier: 'gold', badge: 'Winner', event: "BIC Hackathon V4", description: "LoRa GPS tracker prototype for long-range location data. Boston International College." },
    { tier: 'gold', badge: '3rd place', event: "Hack the Future: AI & Open Source", description: "Navikam, a LoRa GPS tracker with geofencing. Open Community track." },
    { tier: 'silver', badge: 'Runner-up', event: "BIC Hackathon V3", description: "Sign2Speech, sign language recognition with computer vision." },
    { tier: 'silver', badge: 'Runner-up', event: "BIC Hackathon V2", description: "CanSat environmental monitoring demonstration." },
    { tier: 'silver', badge: 'Hackathon', event: "KUSOM IS Hackathon", description: "LoRaFence, LoRa communication with GSM integration. Kathmandu University School of Management." },
    { tier: 'silver', badge: 'Top 5 finalist', event: "Startup & Idea Fest 2022", description: "No Hassle Traveller queue management pitch. Living with ICT & ICT Foundation Nepal." },
];

export const organized = [
    { event: "United Tech Club", description: "President 2024-25, Vice President 2022-24, founding member and event manager 2021-22. Led the executive team and national hackathons." },
    { event: "WordCamp Bharatpur 2025", description: "Communication Manager, coordinating speakers, sponsors, volunteers and the organising team." },
    { event: "Chitwan Landmark Toastmasters", description: "Vice President Membership 2025-26 and Vice President Education 2024-25." },
    { event: "Bagmati UNESCO Club", description: "Member of the Science & Technology Department since 2024." },
];

export const experiences = [
    {
        role: "Assistant Lecturer",
        company: "United Technical College",
        period: "2026 - now",
        location: "Bharatpur, Nepal",
        description: [
            "Teaching and monitoring classes in Network & Cyber Security and C Programming.",
        ],
    },
    {
        role: "IoT Engineer",
        company: "Infiniti Tech Labs Pvt. Ltd.",
        period: "2025 - 2026",
        location: "Chitwan, Nepal",
        description: [
            "Researched and developed IoT products and embedded solutions, mainly on ESP32.",
            "Worked on LoRa and wireless communication, embedded programming and hardware-software integration.",
            "Prototyped, tested and shipped products from concept to implementation.",
            "Contributed to Bhunte, the team's desktop bot IoT product.",
        ],
    },
    {
        role: "QA Intern",
        company: "101 Info Tech",
        period: "2022",
        location: "Chitwan, Nepal",
        description: [
            "Manual black-box testing of web applications.",
            "Tested features against requirements and reported bugs, functional issues and usability problems.",
        ],
    },
];

export const certifications = [
    { title: "Smart Canteen System for Nepalese Institutions Using ESP32 and NFC", issuer: "Journal of UTEC Engineering Management, 3(1), 146-154 (publication)", date: "2025", link: "" },
    { title: "Computer Security", issuer: "TryHackMe", date: "Oct 2024", link: "" },
    { title: "Taekwondo 4th Dan Black Belt", issuer: "Kukkiwon", date: "Feb 2025", link: "" },
];

// Keys must match the icon map in apps/SkillsApp.jsx
export const skillGroups = [
    { title: "Languages", skills: ["Python", "PHP", "C", "SQL (MySQL)"] },
    { title: "Web", skills: ["HTML/CSS", "PHP"] },
    { title: "IoT & Embedded", skills: ["ESP32", "LoRa", "GPS", "IoT & Embedded Systems"] },
    { title: "Networking & Security", skills: ["Cisco Packet Tracer", "Kali Linux", "TryHackMe"] },
    { title: "Tools", skills: ["Git/GitHub", "Manual Software Testing", "MySQL"] },
    { title: "Leadership", skills: ["Event Management", "Public Speaking", "Team Leadership", "Workshop Facilitation"] },
];
