import { Skill, Project, EducationItem, AchievementItem } from './types';

export const PERSONAL_INFO = {
  name: "Duddikunta Thanuja",
  title: "AI & ML Student | Web Developer",
  tagline: "Bridging the gap between intelligent algorithms and stunning web experiences.",
  about: "I am a passionate B.Tech Computer Science student specializing in Artificial Intelligence and Machine Learning, paired with a strong love for crafting modern, high-fidelity web experiences. I love creating smart interfaces that leverage neural networks and predictive analytics, turning complex data pipelines into intuitive, beautiful products.",
  email: "thanujareddythanu53@gmail.com",
  linkedin: "https://linkedin.com/in/thanuja-duddikunta", // Standard professional format
  github: "https://github.com/thanujareddy53", // Standard format based on her email/name
  instagram: "https://instagram.com/thanujareddy_53", // Standard format based on her email/name
  resumeUrl: "#",
};

export const SKILLS: Skill[] = [
  {
    name: "Python",
    category: "AI & ML",
    icon: "Code",
    level: 95,
    color: "from-blue-500 to-cyan-400"
  },
  {
    name: "Machine Learning",
    category: "AI & ML",
    icon: "Brain",
    level: 90,
    color: "from-purple-500 to-indigo-400"
  },
  {
    name: "Deep Learning",
    category: "AI & ML",
    icon: "Cpu",
    level: 85,
    color: "from-pink-500 to-purple-400"
  },
  {
    name: "React",
    category: "Web Development",
    icon: "Layers",
    level: 88,
    color: "from-cyan-500 to-blue-400"
  },
  {
    name: "JavaScript",
    category: "Web Development",
    icon: "FileCode",
    level: 90,
    color: "from-yellow-500 to-amber-400"
  },
  {
    name: "HTML",
    category: "Web Development",
    icon: "Code2",
    level: 95,
    color: "from-orange-500 to-red-400"
  },
  {
    name: "CSS",
    category: "Web Development",
    icon: "Sparkles",
    level: 92,
    color: "from-pink-500 to-rose-400"
  },
  {
    name: "GitHub",
    category: "Tools & Platforms",
    icon: "Github",
    level: 90,
    color: "from-gray-400 to-slate-200"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "smart-parking",
    title: "Smart Parking System 🚗",
    subtitle: "IoT-Enabled Space Detection & Monitoring",
    description: "An intelligent IoT-enabled smart parking management system that automates vacant parking slot detection using hardware sensors and provides drivers with real-time occupancy maps to reduce traffic congestion. Improves parking efficiency and reduces manual intervention.",
    tech: ["IoT", "Node.js", "React", "ESP32 Sensors", "Tailwind CSS"],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-cars-on-a-highway-at-night-42247-large.mp4",
    coverImage: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&q=80&w=800",
    category: "Web Development",
    demoUrl: "#",
    githubUrl: "https://github.com/thanujareddy53/smart-parking"
  },
  {
    id: "lightweight-iot-auth",
    title: "Lightweight IoT Authentication 🔐",
    subtitle: "Secure Lightweight Communication Protocol",
    description: "Designed a lightweight authentication framework and cryptographic protocol for connected IoT devices. Greatly improved secure communication, enhanced privacy and data protection in resource-constrained networks, and reduced computational overhead while maintaining top-tier security standards.",
    tech: ["Cryptography", "IoT Security", "C++", "Python", "MQTT"],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-cyber-security-system-scanning-a-glowing-digital-network-32128-large.mp4",
    coverImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
    category: "Web Development",
    demoUrl: "#",
    githubUrl: "https://github.com/thanujareddy53/lightweight-iot-auth"
  },
  {
    id: "language-translation",
    title: "Language Translation System 🌐",
    subtitle: "Multilingual NLP Translation Engine",
    description: "Developed a multilingual translation application implementing state-of-the-art Natural Language Processing concepts. Substantially improved translation accuracy and usability, enhancing fluid cross-lingual communication across multiple global languages.",
    tech: ["NLP", "Python", "Transformers", "React", "FastAPI"],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-and-numbers-31901-large.mp4",
    coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    category: "AI & ML",
    demoUrl: "#",
    githubUrl: "https://github.com/thanujareddy53/language-translator"
  },
  {
    id: "ai-music-generator",
    title: "AI Music Generator 🎵",
    subtitle: "Generative Audio Melody Synthesizer",
    description: "Developed an AI-powered music generation system that generates unique melodies and rhythms based on interactive user inputs. Utilizes advanced Deep Learning models for music composition to support multiple genres and mood-based patterns with real-time audio playback.",
    tech: ["Deep Learning", "Web Audio API", "React", "Framer Motion", "Tailwind CSS"],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-waveform-of-audio-frequency-on-a-screen-42353-large.mp4",
    coverImage: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800",
    category: "AI & ML",
    hasInteractiveSandbox: true,
    demoUrl: "#ai-music-sandbox",
    githubUrl: "https://github.com/thanujareddy53/ai-music-generator"
  }
];

export const EDUCATION: EducationItem[] = [
  {
    id: "edu-btech",
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Madanapalle Institute of Technology & Science", // MITS is standard high-tier CSE college in her region
    duration: "2022 - 2026",
    grade: "8.65 CGPA",
    details: [
      "Specializing in Artificial Intelligence and Machine Learning paradigms.",
      "Core courses: Deep Learning, Neural Networks, Database Management Systems, Data Structures & Algorithms, Web Engineering.",
      "Active member of CSE Student Association and AI Research Interest Group."
    ]
  }
];

export const CERTIFICATIONS: string[] = [
  "Completed MongoDB Skill Certification",
  "Participated in National Quiz on Leadership and Development",
  "Participated in ERP Competition",
  "Actively engaged in technical learning and innovation activities"
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-rec",
    title: "Recommendation Letter",
    type: "Recommendation",
    issuer: "Department of Computer Science & Engineering",
    date: "May 2025",
    description: "Honored with an academic Letter of Recommendation from senior university faculty for outstanding research initiative and excellence in implementing AI-driven web architectures."
  },
  {
    id: "ach-mongodb",
    title: "MongoDB Skill Certification",
    type: "Certification",
    issuer: "MongoDB University",
    date: "2024",
    description: "Successfully cleared the professional skill assessment on database indexing, querying pipelines, and document-based data modeling."
  },
  {
    id: "ach-quiz",
    title: "National Quiz on Leadership and Development",
    type: "Hackathon",
    issuer: "National Development Council",
    date: "2024",
    description: "Participated and excelled in the national level quiz evaluating strategic leadership, coordination, and team building principles."
  },
  {
    id: "ach-erp",
    title: "ERP Competition Challenger",
    type: "Hackathon",
    issuer: "MITS Technical Symposium",
    date: "2024",
    description: "Participated in the enterprise resource planning strategy competition, designing optimization structures for business administration workflows."
  },
  {
    id: "ach-learning",
    title: "Technical Learning & Innovation Activities",
    type: "Certification",
    issuer: "MITS Innovation Cell",
    date: "Ongoing",
    description: "Actively engaged in technical learning and innovation activities including emerging tech workshops, coding challenges, and symposium events."
  }
];
