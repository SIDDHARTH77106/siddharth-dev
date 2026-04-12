import { Github, Linkedin, Mail, Code, Database, Server, BookOpen, MapPin, Phone } from "lucide-react";

export const personalInfo = {
  name: "Siddharath Gautam", // Updated the spelling of your name
  role: "Full-Stack Web Developer",
  location: "Pune, Maharashtra",
  email: "siddharthgautam77106@gmail.com",
  linkedin: "https://www.linkedin.com/in/siddharth-gautam-8a6236222/",
  github: "https://github.com/SIDDHARTH77106",
  resume: "/Siddharth_Resume%20(1).pdf",
  phone: "+91-9758122902",
  about: "Based in the tech hub of Pune, I am an Electronics Engineer turned Full-Stack Developer with a passion for building scalable, high-performance web applications. My journey from hardware logic to software architecture gives me a unique perspective on problem-solving. I don't just write code; I craft digital experiences that drive business growth. Currently expanding my horizons in Next.js and System Design, I am ready to join a team that values innovation and impact.",
};

export const skills = [
  { 
    name: "Frontend Mastery", 
    icon: <Code size={24} />, 
    items: ["React.js", "Next.js 14", "Tailwind CSS", "Framer Motion", "TypeScript"] 
  },
  { 
    name: "Backend Engineering", 
    icon: <Server size={24} />, 
    items: ["Node.js", "Express.js", "RESTful APIs", "JWT Auth", "Socket.io"] 
  },
  { 
    name: "Database Architecture", 
    icon: <Database size={24} />, 
    items: ["MongoDB", "Mongoose", "MySQL", "Aggregation Pipelines"] 
  },
  { 
    name: "Core Tools", 
    icon: <BookOpen size={24} />, 
    items: ["Git & GitHub", "Postman", "Vercel Deployment", "Linux", "VS Code"] 
  },
];

export const education = [
  {
    institution: "Gurukul Kangri Vishwavidyalaya, Haridwar",
    degree: "B.Tech in Electronics Engineering",
    year: "2021-2025",
    grade: "CGPA: 7.0"
  },
  {
    institution: "Raja K. Singh I.C., Shahjahanpur",
    degree: "Higher Secondary (12th)",
    year: "2019-2021",
    grade: "74%"
  }
];

export const experience = [
  {
    company: "Alarth Green Private Limited",
    role: "Front-end Development Intern",
    period: "April 2026 - Present",
    type: "Internship (3 Months)",
    location: "Ghaziabad, UP (Remote)",
    description: [
      "Contributing to the development of digital infrastructure for AI-powered climate intelligence and sustainable energy transition.",
      "Developing responsive, modern, and highly optimized user interfaces utilizing React.js and modern web technologies.",
      "Ensuring code scalability and cross-browser compatibility to enhance overall application performance."
    ]
  },
  {
    company: "dwi4u.com",
    role: "Frontend Developer Intern",
    period: "2024 - 2025",
    type: "Internship",
    location: "Hybrid",
    description: [
      "Developed and maintained highly responsive user interfaces using React.js and Tailwind CSS, improving platform rendering speed by 15%.",
      "Translated complex Figma design mockups into 20+ fully functional, reusable frontend components.",
      "Collaborated closely with backend developers to integrate RESTful APIs, successfully debugging critical UI issues."
    ]
  },
  {
    company: "Freelance & Open Source",
    role: "Full-Stack Developer",
    period: "2025 - Present",
    type: "Self-Employed",
    location: "Pune, India",
    description: [
      "Developing high-performance web applications for diverse clients using Next.js and Tailwind.",
      "Building and deploying live projects like Indravolt and Vida Sigma.",
      "Focusing on clean architecture, SEO optimization, and responsive design.",
      "Continuously learning advanced MERN stack concepts to deliver industry-standard solutions."
    ]
  }
];

export const projects = [
   {
    title: "Indravolt Technology",
    status: "Building Now 🚧",
    tech: ["Next.js", "Tailwind", "Framer Motion"],
    description: "Corporate platform for electrical solutions with modern animations and industrial UI.",
    link: "https://github.com/SIDDHARTH77106",
    demo: "https://indravolt-technology.vercel.app/"
  },
  {
    title: "Siddhivinayak Engineering",
    status: "Live Project",
    tech: ["React", "Tailwind"],
    description: "Engineering portfolio showcasing manufacturing capabilities and B2B services.",
   link: "https://github.com/SIDDHARTH77106/siddhivinayak-engineering", 
    demo: "https://siddhivinayak-engineering-661w.vercel.app/" 
  },
  {
    title: "Abhay Ayulife",
    status: "Beta Phase",
    tech: ["React", "Responsive UI"],
    description: "Ayurveda-focused wellness platform for health services and products.",
    link: "https://github.com/SIDDHARTH77106",
    demo: "https://abhay-ayulife.vercel.app/"
  },
  {
    title: "Vida Sigma",
    status: "Live Project",
    tech: ["Next.js", "Tailwind"],
    description: "Modern landing page for tech services with high-performance visuals.",
    link: "https://github.com/SIDDHARTH77106",
    demo: "https://vida-sigma.vercel.app/"
  },
  {
    title: "Rising Helix",
    status: "Personal Project",
    tech: ["React", "Vercel"],
    description: "Interactive digital project platform with innovative layout structures.",
    link: "https://github.com/SIDDHARTH77106",
    demo: "https://rising-helix.vercel.app/"
  },
  {
    title: "APS Tech Project",
    status: "Live Project",
    tech: ["Next.js", "Tailwind", "PostCSS"],
    description: "Technical solution portal designed for streamlined project management and service delivery displays.",
    link: "https://github.com/SIDDHARTH77106",
    demo: "https://aps-tech-project.vercel.app/"
  },
  {
    title: "My Soloricaa",
    status: "Live Project",
    tech: ["Next.js", "Tailwind"],
    description: "Sustainable energy platform focused on solar power solutions.",
    link: "https://github.com/SIDDHARTH77106",
    demo: "https://my-soloricaa-7e1q.vercel.app/"
  },
  {
    title: "Rock Paper Scissors",
    status: "Game Logic",
    tech: ["JavaScript", "CSS"],
    description: "Interactive game demonstrating core JS logic and state management.",
    link: "https://github.com/SIDDHARTH77106",
    demo: "https://rock-paper-scissors-plum-xi.vercel.app/"
  },
  {
    title: "Amazon Clone",
    status: "Personal",
    tech: ["React", "CSS"],
    description: "Functional clone of Amazon UI with product listings and cart features.",
    link: "https://github.com/SIDDHARTH77106",
    demo: "https://amznclon.netlify.app/"
  },
  {
    title: "IoT Energy Meter",
    status: "Hardware",
    tech: ["ESP32", "C++"],
    description: "IoT system for real-time voltage/current monitoring on the cloud.",
    link: "https://github.com/SIDDHARTH77106",
    demo: "#"
  }
];
