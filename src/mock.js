export const profile = {
  name: "Mantasha Siddique",
  handle: "mantasha.dev",
  role: "Software Engineer",
  subRole: "Full-Stack Developer  ·  AI & ML Undergraduate",
  tagline:
    "I build complete applications — from pixel-perfect interfaces to resilient backends and well-structured databases.",
  location: "Chandigarh, India",
  email: "mantashasiddique35@gmail.com",
  phone: "+91 78883 29272",
  linkedin: "https://www.linkedin.com/in/mantashasiddique-ai-ml-support/",
  github: "https://github.com/mantashascodewithme/portfolio/agents?author=mantashascodewithme",
  resumeUrl: "#",
  availability: "open_to_work",
  yearsCoding: 3,
  currentFocus: "MERN Stack · Spring Boot · System Design",
};

export const aboutLong = `I'm a Software Engineering student at Chandigarh University pursuing B.E. in Artificial Intelligence & Machine Learning (AIML) (2022 – 2026). I enjoy building complete applications — designing the frontend, handling backend logic and shaping the database layer.

I have hands-on experience with the MERN stack and Java Spring Boot, along with a solid understanding of Data Structures, OOP and DBMS. What sets me apart is that I don't just write code — I try to understand how systems work, keep things structured and build applications that feel both functional and genuinely user-friendly.

Right now I'm looking for an opportunity where I can work on real-world systems, learn from experienced developers and grow into a strong software engineer while contributing to meaningful projects.`;

export const stats = [
  { label: "Languages", value: "04" },
  { label: "Projects Built", value: "03+" },
  { label: "Stack Depth", value: "MERN" },
  { label: "Status", value: "Available" },
];

// Programming languages with official DevIcon logos & deep details (used in popups)
export const languages = [
  {
    id: "java",
    name: "Java",
    proficiency: 90,
    years: 3,
    tagline: "My primary language for backend & OOP heavy systems.",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    color: "#f89820",
    paradigms: ["Object-Oriented", "Concurrent", "Class-Based"],
    description:
      "I use Java for building enterprise-style backends with Spring Boot, handling REST APIs, JDBC and multi-threaded logic. Most of my DSA practice also lives here.",
    snippet: `public class Developer {\n    String name = \"Mantasha\";\n    String stack = \"Java + Spring Boot\";\n\n    public void build(String idea) {\n        System.out.println(\"Shipping: \" + idea);\n    }\n}`,
    uses: ["Spring Boot APIs", "DSA Practice", "OOP Projects", "JDBC / MySQL"],
  },
  {
    id: "python",
    name: "Python",
    proficiency: 82,
    years: 2,
    tagline: "For AI / ML workflows and quick scripting.",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    color: "#3776ab",
    paradigms: ["Multi-Paradigm", "Interpreted", "Dynamic"],
    description:
      "Python is my tool of choice for anything involving data, ML experiments and automation. Comfortable with NumPy, Pandas and Jupyter-driven workflows.",
    snippet: `def greet(user: str) -> str:\n    return f\"Hello, {user} — let\u2019s build.\"\n\nprint(greet(\"World\"))`,
    uses: ["Machine Learning", "Data Analysis", "Scripts & Automation", "Jupyter Notebooks"],
  },
  {
    id: "cplusplus",
    name: "C++",
    proficiency: 78,
    years: 2,
    tagline: "The language that taught me how machines really think.",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    color: "#00599c",
    paradigms: ["Systems", "Object-Oriented", "Low-Level"],
    description:
      "C++ is where I sharpened my understanding of memory, pointers, STL and algorithmic thinking. Most of my competitive-programming muscle was built here.",
    snippet: `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Code. Debug. Repeat.\" << endl;\n    return 0;\n}`,
    uses: ["Competitive Programming", "DSA & Algorithms", "STL Mastery", "System Fundamentals"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    proficiency: 88,
    years: 2,
    tagline: "The glue of every web app I build.",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    color: "#f7df1e",
    paradigms: ["Event-Driven", "Functional", "Prototype-Based"],
    description:
      "JavaScript drives every full-stack project I ship — React on the client, Node + Express on the server. Comfortable with async flows, hooks and REST integration.",
    snippet: `const build = async (idea) => {\n  const res = await fetch('/api/' + idea);\n  const data = await res.json();\n  return data;\n};`,
    uses: ["React Frontends", "Node / Express APIs", "Async & Fetch", "MERN Stack"],
  },
];

// Broader tech stack for the skill matrix
export const stack = {
  frontend: [
    { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  ],
  backend: [
    { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
    { name: "Spring Boot", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
    { name: "REST APIs", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
  ],
  databases: [
    { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  ],
  tools: [
    { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
    { name: "Eclipse", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/eclipse/eclipse-original.svg" },
    { name: "Jupyter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg" },
    { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
  ],
  concepts: ["Data Structures", "OOP", "DBMS", "SDLC", "Operating Systems", "System Design (basics)"],
};

export const projects = [
  {
    id: "p1",
    title: "Smart Attendance System",
    subtitle: "Face Recognition + ID Authentication",
    year: "2025",
    summary:
      "A full-stack attendance platform that combines facial recognition with ID-card scanning for zero-proxy, tamper-resistant attendance tracking.",
    description:
      "Built as a MERN-stack application with a dedicated MySQL database layer. Faculty get live, tamper-proof attendance sessions and each entry is validated through dual authentication — face match plus a scanned ID. Built for real deployment in a college campus.",
    stack: ["MongoDB", "Express", "React", "Node.js", "MySQL", "Python (FR)"],
    highlights: [
      "Dual authentication — face + ID to stop proxy attendance",
      "Role-based dashboards for faculty & admin",
      "Normalized MySQL schema, indexed for fast reporting",
    ],
    tags: ["Full Stack", "AI", "Auth"],
    repo: "#",
    demo: "#",
    accent: "emerald",
  },
  {
    id: "p2",
    title: "AI Multi-Language Assistant",
    subtitle: "Multilingual Conversational Assistant",
    year: "2024",
    summary:
      "An AI assistant that understands, translates and responds across multiple languages — built around a clean Python backend and a lightweight chat interface.",
    description:
      "Focused on making the interaction feel simple and useful. Built the backend logic for intent detection and response shaping, and kept the UI minimal so users from different language backgrounds can talk to it without friction.",
    stack: ["Python", "NLP", "JavaScript", "REST API"],
    highlights: [
      "Handles multilingual input seamlessly",
      "Modular response-handling pipeline",
      "Simple, distraction-free chat UI",
    ],
    tags: ["AI", "NLP", "Python"],
    repo: "#",
    demo: "#",
    accent: "amber",
  },
  {
    id: "p3",
    title: "React Component Studio",
    subtitle: "Responsive React Web Application",
    year: "2024",
    summary:
      "A responsive React.js web application built around reusable components, clean state management and smooth API integration.",
    description:
      "A playground where I practiced component composition, hook patterns and API consumption. Every view is responsive and the component library is fully reusable across pages — my personal proof that clean UI can still be fast.",
    stack: ["React", "JavaScript", "REST APIs", "CSS"],
    highlights: [
      "Reusable, prop-driven component library",
      "Fully responsive on mobile & desktop",
      "Clean UI, smooth transitions, zero clutter",
    ],
    tags: ["Frontend", "React"],
    repo: "#",
    demo: "#",
    accent: "sky",
  },
];

export const education = [
  {
    school: "Chandigarh University",
    degree: "B.E. · Artificial Intelligence & Machine Learning (AIML)",
    period: "2022 – 2026",
    location: "Punjab, India",
    notes: [
      "Core coursework: Data Structures, DBMS, Operating Systems, OOP, SDLC",
      "Applied focus: full-stack development, AI/ML fundamentals",
    ],
  },
];

export const strengths = [
  { title: "End-to-End Builder", body: "From UI to DB — I own the whole stack and love it." },
  { title: "Structured Thinker", body: "I care about clean folder structures, naming and module boundaries." },
  { title: "Fast Learner", body: "I ramp up on new frameworks quickly and ship real things with them." },
  { title: "Debug-First Mindset", body: "I'd rather understand the root cause than patch the symptom." },
];

export const timeline = [
  { year: "2022", title: "Started B.E. at Chandigarh University", desc: "Kicked off my AI & ML journey." },
  { year: "2023", title: "Fell in love with C++ & DSA", desc: "Daily problem solving became a habit." },
  { year: "2024", title: "Built first MERN project", desc: "Shipped the React Component Studio + AI assistant." },
  { year: "2025", title: "Smart Attendance System", desc: "Full-stack system with dual auth, live in-campus use." },
  { year: "2026", title: "Graduating & going full-time", desc: "Looking for a team where I can grow into a strong SWE." },
];

// Local-only contact submission mock. Replaced by backend later.
export const submitMessageMock = async (payload) => {
  await new Promise((r) => setTimeout(r, 700));
  const store = JSON.parse(localStorage.getItem("msgs") || "[]");
  store.unshift({ ...payload, at: new Date().toISOString() });
  localStorage.setItem("msgs", JSON.stringify(store));
  return { ok: true, id: `msg_${Date.now()}` };
};
