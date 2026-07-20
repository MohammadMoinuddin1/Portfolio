import React, { useEffect, useRef, useState } from "react";
import {
  SiCplusplus, SiPython, SiReact, SiHtml5, SiCss3, SiMongodb, SiNodedotjs,
  SiExpress, SiFirebase, SiGit, SiGithub, SiJavascript, SiJsonwebtokens,
  SiRazorpay,
} from "react-icons/si";
import { DiJava } from "react-icons/di";
import { TbDatabase, TbBrandOpenai } from "react-icons/tb";

const TECH = [
  { label: "Java", Icon: DiJava, color: "#F89820", url: "https://www.oracle.com/java/" },
  { label: "C++", Icon: SiCplusplus, color: "#00599C", url: "https://isocpp.org/" },
  { label: "Python", Icon: SiPython, color: "#3776AB", url: "https://www.python.org/" },
  { label: "SQL", Icon: TbDatabase, color: "#4479A1", url: "https://en.wikipedia.org/wiki/SQL" },
  { label: "JavaScript", Icon: SiJavascript, color: "#F7DF1E", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { label: "React", Icon: SiReact, color: "#61DAFB", url: "https://react.dev/" },
  { label: "Node.js", Icon: SiNodedotjs, color: "#5FA04E", url: "https://nodejs.org/" },
  { label: "Express", Icon: SiExpress, color: "#E7E7E7", url: "https://expressjs.com/" },
  { label: "MongoDB", Icon: SiMongodb, color: "#47A248", url: "https://www.mongodb.com/" },
  { label: "HTML5", Icon: SiHtml5, color: "#E34F26", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  { label: "CSS3", Icon: SiCss3, color: "#1572B6", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  { label: "JWT", Icon: SiJsonwebtokens, color: "#E7E7E7", url: "https://jwt.io/" },
  { label: "Firebase", Icon: SiFirebase, color: "#FFCA28", url: "https://firebase.google.com/" },
  { label: "Razorpay", Icon: SiRazorpay, color: "#3395FF", url: "https://razorpay.com/" },
  { label: "LLM APIs", Icon: TbBrandOpenai, color: "#E7E7E7", url: "https://platform.openai.com/docs" },
  { label: "Git", Icon: SiGit, color: "#F05032", url: "https://git-scm.com/" },
  { label: "GitHub", Icon: SiGithub, color: "#E7E7E7", url: "https://github.com/moinuddin-hmza" },
];

/* ---------------- data ---------------- */

const LINKS = {
  email: "mohammadmoinuddin790@gmail.com",
  phone: "+91 9959596333",
  linkedin: "https://www.linkedin.com/in/moinuddin-mohammad-259b84357",
  github: "https://github.com/moinuddin-hmza",
  leetcode: "https://leetcode.com/u/moinuddin7861/",
  resume: "./resume/Moinuddin_Mohammad_Resume.pdf",
};

const SKILLS = [
  { label: "Languages", tags: ["Java", "C++", "Python", "SQL"] },
  { label: "Core CS", tags: ["Data Structures", "Algorithms", "OOP", "System Design", "OS", "DBMS"] },
  { label: "Backend & Distributed Systems", tags: ["REST APIs", "Microservices", "JWT Auth", "Multi-tier Design"] },
  { label: "Frontend", tags: ["React.js", "HTML", "CSS"] },
  { label: "Security", tags: ["App Security", "Vulnerability Testing", "Cybersecurity Fundamentals"] },
  { label: "AI / ML", tags: ["Prompt Engineering", "LLM APIs"] },
];

// Self-assessed proficiency (0-100). These are subjective estimates —
// adjust the numbers in this array to match your own honest self-rating.
const PROFICIENCY = [
  { label: "Java", level: 85 },
  { label: "DSA & Algorithms", level: 88 },
  { label: "System Design", level: 75 },
  { label: "Python", level: 80 },
  { label: "React.js", level: 78 },
  { label: "Cloud (AWS / Azure)", level: 60 },
];

const CURRENTLY_LEARNING = [
  "Deepening AWS & Azure cloud architecture",
  "Distributed systems at production scale",
  "Advanced LLM application design",
];

const EXPERIENCE = [
  {
    role: "Software Engineering Intern",
    org: "Infosys Springboard",
    date: "Nov 2025 — Jan 2026",
    bullets: [
      "Built WebScanPro, a web application security testing tool, as part of Internship 6.0 (B6-7) — completed the full assignment cycle end to end.",
      "Analyzed and hardened web applications against common vulnerabilities using structured secure-coding practices.",
      "Applied vulnerability-detection techniques to catch security gaps before they reached production.",
    ],
  },
  {
    role: "President",
    org: "X-Kernel Coding Club, GRIET",
    date: "2023 — Present",
    bullets: [
      "Lead coding events, hackathons, and technical workshops for 100+ participants each cycle.",
      "Built and scaled a peer-learning program that grew into the club's core coding culture.",
      "Coordinate cross-functional teams — logistics, content, judging — to run events independently end to end.",
    ],
  },
];

const PROJECTS = [
  {
    file: "travely.js",
    title: "Travely",
    subtitle: "Scalable Tour Booking Platform",
    year: "2025",
    desc: "A tour-booking platform built to hold up under concurrent load — modular, service-oriented backend with JWT-secured sessions instead of a single monolith doing everything.",
    tags: ["MERN", "Microservices", "JWT", "REST API"],
    github: "https://github.com/moinuddin-hmza/Tours-and-Travel",
    live: null,
  },
  {
    file: "edtech-app.jsx",
    title: "Learning App",
    subtitle: "EdTech Platform",
    year: "2024",
    desc: "A real-time learning platform with secure Razorpay payments and Firebase-backed auth, tuned for fast UI response under live data sync.",
    tags: ["React.js", "Firebase", "Razorpay"],
    github: null,
    live: null,
  },
  {
    file: "chatbot.py",
    title: "AI Chatbot System",
    subtitle: "Conversational Assistant",
    year: "2025",
    desc: "An LLM-backed chatbot with a structured prompt design layer built specifically to raise response accuracy, plus backend logic that scales to real-time, multi-user conversations.",
    tags: ["Python", "LLM APIs", "Prompt Engineering"],
    github: null,
    live: null,
  },
  {
    file: "portfolio.jsx",
    title: "This Portfolio",
    subtitle: "Interactive Developer Site",
    year: "2026",
    desc: "Yes, this site is a project too. A voice-enabled AI assistant answering questions live, a Cloudflare Worker backend that keeps API keys off the client, live GitHub/LeetCode data fetching, and a hand-built animation system — all shipped to production.",
    tags: ["React", "Vite", "Cloudflare Workers", "Web Speech API", "CI/CD"],
    github: "https://github.com/moinuddin-hmza/portfolio",
    live: "https://moinuddin-hmza.github.io/portfolio/",
  },
];

const CERTS = [
  { name: "WebScanPro — Web App Security Testing Tool", issuer: "Infosys Springboard · Internship 6.0", date: "Mar 9, 2026", file: "./certificates/webscanpro.pdf", image: "./certificates/thumbs/webscanpro.jpg", full: "./certificates/full/webscanpro.jpg" },
  { name: "Generative AI & Prompt Engineering", issuer: "GRIET", date: null, file: null, image: null, full: null },
  { name: "Cybersecurity Fundamentals", issuer: "Cisco", date: null, file: null, image: null, full: null },
  { name: "Fundamentals of Information Security", issuer: "Infosys Springboard", date: "May 30, 2025", file: "./certificates/infosys-information-security.pdf", image: "./certificates/thumbs/infosys-information-security.jpg", full: "./certificates/full/infosys-information-security.jpg" },
  { name: "AWS Cloud Practitioner Essentials", issuer: "AWS Training and Certification", date: "Apr 27, 2025", file: "./certificates/aws-cloud-practitioner.pdf", image: "./certificates/thumbs/aws-cloud-practitioner.jpg", full: "./certificates/full/aws-cloud-practitioner.jpg" },
  { name: "AI-900: Microsoft Azure AI Fundamentals", issuer: "Infosys Springboard", date: "May 30, 2025", file: "./certificates/infosys-azure-ai900.pdf", image: "./certificates/thumbs/infosys-azure-ai900.jpg", full: "./certificates/full/infosys-azure-ai900.jpg" },
  { name: "Introduction to Artificial Intelligence", issuer: "Infosys Springboard", date: "May 31, 2025", file: "./certificates/infosys-intro-ai.pdf", image: "./certificates/thumbs/infosys-intro-ai.jpg", full: "./certificates/full/infosys-intro-ai.jpg" },
  { name: "Introduction to Data Science", issuer: "Infosys Springboard", date: "May 31, 2025", file: "./certificates/infosys-intro-datascience.pdf", image: "./certificates/thumbs/infosys-intro-datascience.jpg", full: "./certificates/full/infosys-intro-datascience.jpg" },
  { name: "Introduction to Deep Learning", issuer: "Infosys Springboard", date: "May 31, 2025", file: "./certificates/infosys-intro-deeplearning.pdf", image: "./certificates/thumbs/infosys-intro-deeplearning.jpg", full: "./certificates/full/infosys-intro-deeplearning.jpg" },
  { name: "Introduction to Natural Language Processing", issuer: "Infosys Springboard", date: "May 31, 2025", file: "./certificates/infosys-intro-nlp.pdf", image: "./certificates/thumbs/infosys-intro-nlp.jpg", full: "./certificates/full/infosys-intro-nlp.jpg" },
  { name: "Introduction to Robotic Process Automation", issuer: "Infosys Springboard", date: "May 31, 2025", file: "./certificates/infosys-intro-rpa.pdf", image: "./certificates/thumbs/infosys-intro-rpa.jpg", full: "./certificates/full/infosys-intro-rpa.jpg" },
  { name: "Computer Vision 101", issuer: "Infosys Springboard", date: "May 31, 2025", file: "./certificates/infosys-computer-vision.pdf", image: "./certificates/thumbs/infosys-computer-vision.jpg", full: "./certificates/full/infosys-computer-vision.jpg" },
  { name: "Email Writing Skills", issuer: "Infosys Springboard", date: "May 31, 2025", file: "./certificates/infosys-email-writing.pdf", image: "./certificates/thumbs/infosys-email-writing.jpg", full: "./certificates/full/infosys-email-writing.jpg" },
  { name: "Time Management", issuer: "Infosys Springboard", date: "May 31, 2025", file: "./certificates/infosys-time-management.pdf", image: "./certificates/thumbs/infosys-time-management.jpg", full: "./certificates/full/infosys-time-management.jpg" },
  { name: "Get the Most Out of Atlassian Intelligence", issuer: "Atlassian · Learning Path", date: "May 4, 2025", file: "./certificates/atlassian-intelligence.pdf", image: "./certificates/thumbs/atlassian-intelligence.jpg", full: "./certificates/full/atlassian-intelligence.jpg" },
];

/* ---------------- recruiter FAQ knowledge base ---------------- */
/* Keyword-matched Q&A — runs entirely in the browser, no API/model call. */
const FAQ_KB = [
 {
  id: "why-company",
  keywords: ["why this company", "why do you want to join", "why our company", "why should we hire you"],
  answer:
    "I'm excited to join an organization that values innovation, engineering excellence, and continuous learning. I enjoy solving challenging technical problems, collaborating with talented engineers, and building scalable software that creates real business impact.",
},
{
  id: "why-role",
  keywords: ["why software engineer", "why backend", "why sde", "why engineering"],
  answer:
    "Software engineering allows me to combine problem-solving, creativity, and technology to build products that improve people's lives. Backend development particularly interests me because it involves designing scalable architectures, APIs, databases, and distributed systems.",
},
{
  id: "weakness",
  keywords: ["weakness", "biggest weakness", "your weakness"],
  answer:
    "Earlier, I spent too much time perfecting every implementation before sharing it. I've improved by embracing iterative development, seeking feedback earlier, and prioritizing delivering value quickly while maintaining code quality.",
},
{
  id: "strength",
  keywords: ["strength", "greatest strength", "best quality"],
  answer:
    "My biggest strengths are analytical thinking, problem-solving, adaptability, and continuous learning. I enjoy understanding complex systems, learning new technologies quickly, and collaborating effectively with teams.",
},
{
  id: "future",
  keywords: ["five years", "future", "career plan", "career growth", "where do you see yourself"],
  answer:
    "Within five years, I aim to become a highly skilled Software Engineer specializing in distributed systems, cloud computing, and AI-powered applications while mentoring junior engineers and contributing to open-source projects.",
},
{
  id: "teamwork",
  keywords: ["teamwork", "team player", "collaboration", "worked in team"],
  answer:
    "I enjoy collaborating with cross-functional teams, participating in code reviews, sharing knowledge, and ensuring clear communication. My experience leading the X-Kernel Coding Club strengthened my teamwork and coordination skills.",
},
{
  id: "leadership-story",
  keywords: ["leadership example", "leadership experience", "led a team"],
  answer:
    "As President of the X-Kernel Coding Club, I organized workshops, coding competitions, and hackathons involving over 100 students. I coordinated with faculty, delegated responsibilities, mentored junior members, and ensured successful event execution.",
},
{
  id: "challenge",
  keywords: ["challenge", "difficult project", "problem you solved"],
  answer:
    "One challenge was integrating multiple backend components while maintaining security and scalability. I approached it by modularizing the architecture, testing each component independently, and continuously validating the overall system.",
},
{
  id: "failure",
  keywords: ["failure", "mistake", "learned from failure"],
  answer:
    "One lesson I learned was that overengineering a solution can delay delivery. Since then, I focus on building a simple, maintainable solution first and then iteratively improving it based on feedback.",
},
{
  id: "motivation",
  keywords: ["motivation", "what motivates you", "why technology"],
  answer:
    "I'm motivated by solving meaningful problems, continuously learning new technologies, and building software that positively impacts users. Seeing my solutions being used by others gives me great satisfaction.",
},
{
  id: "java",
  keywords: ["java", "core java"],
  answer:
    "Java is my primary programming language. I use it for object-oriented programming, backend development, multithreading, collections, exception handling, and building scalable enterprise applications using Spring Boot.",
},
{
  id: "springboot",
  keywords: ["spring boot", "springboot"],
  answer:
    "Spring Boot is my preferred backend framework for building REST APIs, implementing JWT authentication, integrating databases using JPA/Hibernate, and developing scalable microservices.",
},
{
  id: "react",
  keywords: ["react", "react js", "frontend"],
  answer:
    "I use React.js to build responsive, reusable, and interactive user interfaces using component-based architecture, React Hooks, and modern JavaScript.",
},
{
  id: "microservices",
  keywords: ["microservices", "distributed systems"],
  answer:
    "I understand microservices architecture, where applications are divided into independent services that communicate via APIs, making systems easier to scale, maintain, and deploy.",
},
{
  id: "rest-api",
  keywords: ["rest api", "api", "restful"],
  answer:
    "I build secure RESTful APIs following HTTP standards, proper status codes, authentication, validation, and clean architecture principles.",
},
{
  id: "jwt",
  keywords: ["jwt", "authentication", "authorization"],
  answer:
    "JWT (JSON Web Token) enables secure user authentication by allowing stateless communication between clients and servers through digitally signed tokens.",
},
{
  id: "database",
  keywords: ["mysql", "database", "sql", "dbms"],
  answer:
    "I work primarily with MySQL, designing normalized databases, writing optimized SQL queries, creating relationships, indexing tables, and ensuring efficient data retrieval.",
},
{
  id: "system-design",
  keywords: ["system design", "architecture"],
  answer:
    "I understand scalable system design concepts including load balancing, caching, database optimization, horizontal scaling, CAP theorem, distributed systems, and microservices architecture.",
},
{
  id: "docker",
  keywords: ["docker", "container"],
  answer:
    "Docker helps package applications and their dependencies into lightweight containers, ensuring consistent deployments across development, testing, and production environments.",
},
{
  id: "aws",
  keywords: ["aws", "amazon web services", "cloud"],
  answer:
    "I have foundational knowledge of AWS services including EC2, S3, IAM, and cloud deployment concepts through AWS Cloud Practitioner training.",
},
{
  id: "ai",
  keywords: ["artificial intelligence", "ai", "generative ai"],
  answer:
    "I'm passionate about Generative AI, prompt engineering, LLM integration, AI-powered applications, and building intelligent software that enhances user productivity.",
},
{
  id: "llm",
  keywords: ["llm", "large language model"],
  answer:
    "Large Language Models are AI systems trained on massive text datasets to understand and generate human-like language. I use them through APIs to build intelligent assistants and automation tools.",
},
{
  id: "prompt-engineering",
  keywords: ["prompt engineering", "prompt"],
  answer:
    "Prompt engineering is the practice of designing effective instructions that enable Large Language Models to produce accurate, relevant, and consistent outputs.",
},
{
  id: "cybersecurity",
  keywords: ["cybersecurity", "security", "web security"],
  answer:
    "I'm interested in application security, secure coding, vulnerability detection, OWASP Top 10, authentication, authorization, and protecting applications from common security threats.",
},
{
  id: "travely-details",
  keywords: ["travely project", "tour booking project"],
  answer:
    "Travely is a scalable tour booking platform built using the MERN stack with JWT authentication, REST APIs, and a microservices-inspired architecture. It supports secure user authentication, tour management, and online booking.",
},
{
  id: "learning-app-details",
  keywords: ["learning app", "edtech project"],
  answer:
    "The Learning App is an EdTech platform featuring Firebase authentication, real-time updates, Razorpay payment integration, responsive UI, and course management functionalities.",
},
{
  id: "chatbot-details",
  keywords: ["chatbot", "ai chatbot"],
  answer:
    "The AI Chatbot integrates Large Language Models using structured prompt engineering to answer questions intelligently, assist users, and provide contextual responses.",
},
{
  id: "resume",
  keywords: ["resume", "walk me through your resume", "introduce yourself"],
  answer:
    "I'm Moinuddin Mohammad, a Software Engineer passionate about backend development, AI, distributed systems, and cloud computing. I graduated from GRIET with a B.Tech in Information Technology, have leadership experience as President of the X-Kernel Coding Club, completed a Software Engineering Internship, built multiple full-stack and AI projects, solved over 250 DSA problems, and continuously expand my expertise through certifications and hands-on development.",
},
{
  id: "hobbies",
  keywords: ["hobbies", "interests", "free time"],
  answer:
    "I enjoy solving coding problems, exploring AI technologies, contributing to personal software projects, reading about system design, participating in hackathons, and learning emerging technologies.",
},
{
  id: "open-source",
  keywords: ["open source", "github contribution"],
  answer:
    "I'm actively working toward contributing to open-source projects related to backend engineering, AI applications, and developer tools while continuously improving my GitHub portfolio.",
},
{
  id: "relocation",
  keywords: ["relocate", "relocation", "work location"],
  answer:
    "Yes, I'm open to relocation as well as remote and hybrid opportunities depending on the role and project requirements.",
},
{
  id: "salary",
  keywords: ["salary", "expected salary", "ctc expectation"],
  answer:
    "I'm looking for a compensation package that is competitive with industry standards and reflects my skills, responsibilities, and opportunities for growth. My primary focus is finding the right role where I can learn, contribute, and grow as a Software Engineer.",
},
{
  id: "availability",
  keywords: ["notice period", "availability", "when can you join"],
  answer:
    "I'm available to join based on the company's hiring timeline and can discuss the earliest possible joining date during the interview process.",
},
];

const FAQ_FALLBACK =
  "I don't have a canned answer for that one — this is a lightweight keyword-matched FAQ bot, not a live model. Try asking about skills, experience, projects, education, achievements, leadership, or availability, or just email Moinuddin directly using the Contact section below.";

const FAQ_SUGGESTIONS = [
  "What's your tech stack?",
  "Tell me about Travely",
  "What are your achievements?",
  "Why should we hire you?",
];

function matchFaq(question) {
  const q = question.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const entry of FAQ_KB) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (q.includes(kw)) score += kw.split(" ").length; // reward longer phrase matches
    }
    if (score > bestScore) { bestScore = score; best = entry; }
  }
  return bestScore > 0 ? best.answer : FAQ_FALLBACK;
}



function useTyped(lines, speed = 32) {
  const [out, setOut] = useState([]);
  const [done, setDone] = useState(false);
  const reduced = useRef(
    typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (reduced.current) {
      setOut(lines);
      setDone(true);
      return;
    }
    let li = 0, ci = 0;
    let current = [];
    let cancelled = false;

    function tick() {
      if (cancelled) return;
      if (li >= lines.length) { setDone(true); return; }
      const line = lines[li];
      if (ci <= line.length) {
        current = [...current.slice(0, li), line.slice(0, ci)];
        setOut(current);
        ci++;
        setTimeout(tick, speed);
      } else {
        li++; ci = 0;
        setTimeout(tick, 260);
      }
    }
    tick();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { out, done };
}

/* ---------------- scroll reveal ---------------- */

function useReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setVisible(true); return; }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, ...options }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return [ref, visible];
}

function Reveal({ children, delay = 0, as: Tag = "div", className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </Tag>
  );
}

function useCountUp(target, active, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setVal(target); return; }
    let start = null;
    function step(ts) {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(step);
    }
    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
  return val;
}

/* ---------------- hero node-graph background ---------------- */

function NodeGraph() {
  const nodes = [
    [40, 60], [180, 30], [320, 90], [90, 160], [260, 190],
    [400, 140], [150, 230], [340, 250], [60, 300], [420, 260],
  ];
  const edges = [
    [0,1],[1,2],[0,3],[1,4],[2,5],[3,6],[4,7],[3,8],[5,9],[6,7],[7,9],[2,4]
  ];
  return (
    <svg className="node-graph" viewBox="0 0 460 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]} y1={nodes[a][1]}
          x2={nodes[b][0]} y2={nodes[b][1]}
          className="ng-edge"
          style={{ animationDelay: `${i * 0.18}s` }}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 2.6} className="ng-node" style={{ animationDelay: `${i * 0.22}s` }} />
      ))}
    </svg>
  );
}



/* ---------------- welcome intro splash ---------------- */

function playChime() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5 — soft ascending arpeggio
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const start = now + i * 0.12;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.7);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.75);
    });
    setTimeout(() => ctx.close().catch(() => {}), 1200);
  } catch {}
}

function WelcomeIntro() {
  const [show, setShow] = useState(() => {
    try { return sessionStorage.getItem("moin-intro-seen") !== "1"; } catch { return true; }
  });
  const [exiting, setExiting] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (!show) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [show]);

  function dismiss(delay) {
    try { sessionStorage.setItem("moin-intro-seen", "1"); } catch {}
    setExiting(true);
    setTimeout(() => setShow(false), delay);
  }

  function enter() {
    playChime();
    if (window.speechSynthesis) {
      setTimeout(() => {
        try {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(
            "Welcome to Mohammad Moinuddin's portfolio. How may I help you?"
          );
          utter.rate = 1.0;
          utter.pitch = 1.0;
          const voices = window.speechSynthesis.getVoices();
          const preferred = voices.find((v) => /en-US|en-GB|en-IN/i.test(v.lang) && /female|zira|samantha|google us english/i.test(v.name));
          if (preferred) utter.voice = preferred;
          utter.onstart = () => setSpeaking(true);
          utter.onend = () => setSpeaking(false);
          window.speechSynthesis.speak(utter);
        } catch {}
      }, 480);
    }
    dismiss(1600);
  }

  function skip() {
    dismiss(500);
  }

  if (!show) return null;

  const name = "MOHAMMAD MOINUDDIN";

  return (
    <div className={`intro-overlay ${exiting ? "intro-exit" : ""}`}>
      <NodeGraph />
      <div className="intro-orb-wrap">
        <div className={`intro-orb ${speaking ? "intro-orb-speaking" : ""}`}>
          <div className="orb-wave"><span /><span /><span /><span /><span /></div>
        </div>
      </div>
      <div className="intro-name">
        {name.split("").map((ch, i) => (
          <span key={i} style={{ animationDelay: `${i * 32}ms` }}>{ch === " " ? "\u00A0" : ch}</span>
        ))}
      </div>
      <p className="intro-tagline">Welcome to Mohammad Moinuddin's portfolio. How may I help you?</p>
      <div className="intro-actions">
        <button className="btn btn-primary" onClick={enter}>🔊 Enter portfolio</button>
        <button className="intro-skip" onClick={skip}>Skip intro</button>
      </div>
    </div>
  );
}

/* ---------------- tech marquee + stack ---------------- */

function TechMarquee() {
  const row = [...TECH, ...TECH];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map(({ label, Icon, color }, i) => (
          <span className="marquee-item" key={label + i} style={{ "--tc": color }}>
            <Icon /> {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function TechStack() {
  return (
    <section id="stack">
      <div className="wrap">
        <Reveal>
          <SectionHead
            num="02b · tech stack"
            title="Tools I "
            accent="reach for"
            lede="Tap any icon to jump to its official docs or site."
          />
        </Reveal>
        <div className="tech-grid">
          {TECH.map(({ label, Icon, color, url }, i) => (
            <Reveal delay={(i % 6) * 45} key={label}>
              <a
                className="tech-item"
                href={url}
                target="_blank"
                rel="noreferrer"
                style={{ "--tc": color }}
                title={`${label} — official site`}
              >
                <span className="tech-icon"><Icon /></span>
                <span className="tech-label">{label}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- live dev stats (GitHub + LeetCode) ---------------- */

function useFetchJSON(url, timeoutMs = 6000) {
  const [state, setState] = useState({ loading: true, data: null, error: false });
  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    fetch(url, { signal: controller.signal })
      .then((r) => { if (!r.ok) throw new Error("bad response"); return r.json(); })
      .then((data) => { if (!cancelled) setState({ loading: false, data, error: false }); })
      .catch(() => { if (!cancelled) setState({ loading: false, data: null, error: true }); })
      .finally(() => clearTimeout(timer));
    return () => { cancelled = true; controller.abort(); clearTimeout(timer); };
  }, [url]);
  return state;
}

function GitHubStatsCard() {
  const { loading, data, error } = useFetchJSON("https://api.github.com/users/moinuddin-hmza");
  return (
    <a className="stat-card tilt-card" href={LINKS.github} target="_blank" rel="noreferrer">
      <div className="term-bar">
        <span className="term-dot red" /><span className="term-dot yellow" /><span className="term-dot green" />
        <span className="term-title">github · live</span>
      </div>
      <div className="stat-card-body">
        {loading && <p className="stat-loading">Fetching live GitHub data…</p>}
        {!loading && (error || !data) && (
          <p className="stat-fallback">Live stats unavailable right now — <span className="stat-link">view profile ↗</span></p>
        )}
        {!loading && data && !error && (
          <div className="stat-numbers">
            <div><span className="stat-big">{data.public_repos ?? "—"}</span><span className="stat-small">public repos</span></div>
            <div><span className="stat-big">{data.followers ?? "—"}</span><span className="stat-small">followers</span></div>
            <div><span className="stat-big">{data.created_at ? new Date(data.created_at).getFullYear() : "—"}</span><span className="stat-small">on GitHub since</span></div>
          </div>
        )}
      </div>
    </a>
  );
}

function LeetCodeStatsCard() {
  // Community/unofficial API — LeetCode has no stable public API, so this
  // can go down independently of this site. Falls back to a static link.
  const { loading, data, error } = useFetchJSON("https://leetcode-stats-api.herokuapp.com/moinuddin7861");
  return (
    <a className="stat-card tilt-card" href={LINKS.leetcode} target="_blank" rel="noreferrer">
      <div className="term-bar">
        <span className="term-dot red" /><span className="term-dot yellow" /><span className="term-dot green" />
        <span className="term-title">leetcode · live</span>
      </div>
      <div className="stat-card-body">
        {loading && <p className="stat-loading">Fetching live LeetCode data…</p>}
        {!loading && (error || !data || data.status === "error") && (
          <p className="stat-fallback">Live stats unavailable right now — <span className="stat-link">view profile ↗</span></p>
        )}
        {!loading && data && data.status !== "error" && !error && (
          <div className="stat-numbers">
            <div><span className="stat-big">{data.totalSolved ?? "250+"}</span><span className="stat-small">problems solved</span></div>
            <div><span className="stat-big">{data.easySolved ?? "—"}</span><span className="stat-small">easy</span></div>
            <div><span className="stat-big">{data.ranking ? `#${data.ranking.toLocaleString()}` : "—"}</span><span className="stat-small">global rank</span></div>
          </div>
        )}
      </div>
    </a>
  );
}

function GitHubHeatmap() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="heatmap-card">
      <div className="term-bar">
        <span className="term-dot red" /><span className="term-dot yellow" /><span className="term-dot green" />
        <span className="term-title">contribution activity</span>
      </div>
      <div className="heatmap-body">
        {!failed ? (
          <img
            src="https://ghchart.rshah.org/F2A93B/moinuddin-hmza"
            alt="Moinuddin's GitHub contribution graph"
            className="heatmap-img"
            onError={() => setFailed(true)}
          />
        ) : (
          <p className="stat-fallback">
            Live contribution graph unavailable right now —{" "}
            <a className="stat-link" href={LINKS.github} target="_blank" rel="noreferrer">view on GitHub ↗</a>
          </p>
        )}
      </div>
    </div>
  );
}

function DevStats() {
  return (
    <section id="devstats">
      <div className="wrap">
        <Reveal>
          <SectionHead
            num="02c · live stats"
            title="Straight from "
            accent="the source"
            lede="Pulled live from GitHub and LeetCode — not hardcoded numbers."
          />
        </Reveal>
        <div className="stat-card-grid">
          <Reveal><GitHubStatsCard /></Reveal>
          <Reveal delay={90}><LeetCodeStatsCard /></Reveal>
        </div>
        <Reveal delay={160}><GitHubHeatmap /></Reveal>
      </div>
    </section>
  );
}



/* ---------------- interactive terminal easter egg ---------------- */

function runCommand(raw) {
  const trimmed = raw.trim();
  const [cmd, ...rest] = trimmed.split(/\s+/);
  const arg = rest.join(" ");
  const c = (cmd || "").toLowerCase();

  switch (c) {
    case "help":
      return [
        "Available commands:",
        "  whoami          — quick intro",
        "  skills          — tech stack",
        "  projects        — list of projects",
        "  experience      — work history",
        "  education       — degrees",
        "  certifications  — certs on file",
        "  contact         — how to reach me",
        "  resume          — download link",
        "  sudo hire moinuddin",
        "  clear           — clear the screen",
      ];
    case "whoami":
      return ["Mohammad Moinuddin — Software Engineer, backend & distributed systems, GRIET '26."];
    case "skills":
      return SKILLS.map((s) => `${s.label}: ${s.tags.join(", ")}`);
    case "projects":
      return PROJECTS.map((p) => `${p.title} (${p.year}) — ${p.subtitle}`);
    case "experience":
      return EXPERIENCE.map((e) => `${e.role} · ${e.org} · ${e.date}`);
    case "education":
      return ["B.Tech IT — GRIET, Hyderabad (2023–2026)", "Diploma CSE — merit admission", "School — Sri Aurobindo High School, 10.0 CGPA"];
    case "certifications":
      return CERTS.map((c2) => `${c2.name}${c2.issuer ? " — " + c2.issuer : ""}`);
    case "contact":
      return [`email: ${LINKS.email}`, `phone: ${LINKS.phone}`, `linkedin: ${LINKS.linkedin}`, `github: ${LINKS.github}`];
    case "resume":
      return [`Résumé: ${LINKS.resume} (also in the nav bar)`];
    case "sudo":
      if (arg.toLowerCase().includes("hire moinuddin")) {
        return ["[sudo] password for recruiter: ••••••••", "Permission granted.", "Redirecting to contact section…", "__SCROLL_CONTACT__"];
      }
      return [`sudo: ${arg || "(no argument)"}: permission denied — nice try though`];
    case "ls":
      return ["about/  skills/  experience/  projects/  certifications/  contact/"];
    case "date":
      return [new Date().toString()];
    case "echo":
      return [arg || ""];
    case "":
      return [];
    default:
      return [`command not found: ${c} — type 'help' for a list of commands`];
  }
}

function InteractiveTerminal() {
  const [lines, setLines] = useState([
    { type: "out", text: "Moinuddin's portfolio shell — type 'help' to get started." },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lines]);

  function submit(e) {
    e.preventDefault();
    const cmdText = input;
    if (cmdText.trim().toLowerCase() === "clear") {
      setLines([]);
      setInput("");
      return;
    }
    const output = runCommand(cmdText);
    const scrollToContact = output.includes("__SCROLL_CONTACT__");
    const cleanOutput = output.filter((l) => l !== "__SCROLL_CONTACT__");
    setLines((ls) => [
      ...ls,
      { type: "in", text: cmdText },
      ...cleanOutput.map((text) => ({ type: "out", text })),
    ]);
    setInput("");
    if (scrollToContact) {
      setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 500);
    }
  }

  return (
    <section id="terminal">
      <div className="wrap">
        <Reveal>
          <SectionHead
            num="06 · try it"
            title="Poke around "
            accent="the shell"
            lede="A real, typeable terminal. Try 'help', or go straight for 'sudo hire moinuddin'."
          />
        </Reveal>
        <Reveal delay={80}>
          <div className="term-card" onClick={() => inputRef.current?.focus()}>
            <div className="term-bar">
              <span className="term-dot red" /><span className="term-dot yellow" /><span className="term-dot green" />
              <span className="term-title">guest@moinuddin-portfolio: ~</span>
            </div>
            <div className="shell-body" ref={scrollRef}>
              {lines.map((l, i) => (
                <div key={i} className={`shell-line shell-${l.type}`}>
                  {l.type === "in" ? <><span className="shell-prompt">guest@moinuddin:~$</span> {l.text}</> : l.text}
                </div>
              ))}
              <form className="shell-input-row" onSubmit={submit}>
                <span className="shell-prompt">guest@moinuddin:~$</span>
                <input
                  ref={inputRef}
                  className="shell-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  autoComplete="off"
                  spellCheck="false"
                  aria-label="Terminal command input"
                />
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    function onScroll() { setShow(window.scrollY > 700); }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a
      href="#top"
      className={`back-to-top ${show ? "back-to-top-show" : ""}`}
      aria-label="Back to top"
    >
      ↑
    </a>
  );
}

/* ---------------- Moinuddin Bot — inline voice-enabled assistant ---------------- */

// Leave empty to use the free local FAQ bot only. Paste a deployed
// Cloudflare Worker URL here (see worker/README.md) to upgrade to a real
// LLM that answers using the resume as context.
const LLM_ENDPOINT = ""; // e.g. "https://moinuddin-portfolio-chat.xxx.workers.dev"

const SpeechRecognitionAPI =
  typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);

function useVoice() {
  const [voiceOn, setVoiceOn] = useState(() => {
    try {
      const saved = localStorage.getItem("moinbot-voice");
      return saved === null ? true : saved === "true";
    } catch { return true; }
  });

  useEffect(() => {
    try { localStorage.setItem("moinbot-voice", String(voiceOn)); } catch {}
  }, [voiceOn]);

  function speak(text) {
    if (!voiceOn) return;
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1.02;
      utter.pitch = 1.0;
      utter.volume = 1;
      const voices = window.speechSynthesis.getVoices();
      const preferred = voices.find((v) => /en-US|en-GB|en-IN/i.test(v.lang) && /female|zira|samantha|google us english/i.test(v.name));
      if (preferred) utter.voice = preferred;
      window.speechSynthesis.speak(utter);
    } catch {}
  }

  function stop() {
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch {}
  }

  return { voiceOn, setVoiceOn, speak, stop };
}

function AskBot() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm the Moinuddin Bot 🤖 — what should I call you? (or hit Skip)" },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [listening, setListening] = useState(false);
  const [awaitingName, setAwaitingName] = useState(true);
  const scrollRef = useRef(null);
  const recogRef = useRef(null);
  const { voiceOn, setVoiceOn, speak, stop } = useVoice();

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, thinking]);

  function greet(name) {
    const who = name ? name.trim() : "";
    const text = who
      ? `Hii ${who}, recruiter! Welcome to Moinuddin Mohammad's portfolio. I'm his AI assistant — ask me anything about his skills, experience, or projects.`
      : `Hii recruiter! Welcome to Moinuddin Mohammad's portfolio. I'm his AI assistant — ask me anything about his skills, experience, or projects.`;
    setMessages((m) => [...m, { from: "bot", text }]);
    speak(text);
  }

  function submitName(name) {
    const clean = (name || "").trim();
    setAwaitingName(false);
    if (clean) setMessages((m) => [...m, { from: "user", text: clean }]);
    setInput("");
    greet(clean);
  }

  async function send(text) {
    if (awaitingName) { submitName(text); return; }
    const q = text.trim();
    if (!q || thinking) return;
    setMessages((m) => [...m, { from: "user", text: q }]);
    setInput("");

    if (!LLM_ENDPOINT) {
      const answer = matchFaq(q);
      setMessages((m) => [...m, { from: "bot", text: answer }]);
      speak(answer);
      return;
    }

    setThinking(true);
    try {
      const res = await fetch(LLM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      if (!res.ok) throw new Error("bad response");
      const data = await res.json();
      const answer = data.answer || FAQ_FALLBACK;
      setMessages((m) => [...m, { from: "bot", text: answer }]);
      speak(answer);
    } catch {
      const answer = matchFaq(q);
      setMessages((m) => [...m, { from: "bot", text: answer }]);
      speak(answer);
    } finally {
      setThinking(false);
    }
  }

  function toggleMic() {
    if (!SpeechRecognitionAPI) return;
    if (listening) {
      recogRef.current && recogRef.current.stop();
      setListening(false);
      return;
    }
    const recog = new SpeechRecognitionAPI();
    recog.lang = "en-US";
    recog.interimResults = false;
    recog.maxAlternatives = 1;
    recog.onresult = (e) => {
      const heard = e.results[0][0].transcript;
      setInput(heard);
      send(heard);
    };
    recog.onend = () => setListening(false);
    recog.onerror = () => setListening(false);
    recogRef.current = recog;
    setListening(true);
    recog.start();
  }

  return (
    <div className="askbot-card">
      <div className="term-bar">
        <span className="term-dot red" />
        <span className="term-dot yellow" />
        <span className="term-dot green" />
        <span className="term-title">moinuddin-bot · voice-enabled</span>
        <button
          className="voice-toggle"
          onClick={() => { if (voiceOn) stop(); setVoiceOn((v) => !v); }}
          aria-label={voiceOn ? "Mute voice replies" : "Enable voice replies"}
          title={voiceOn ? "Voice: on" : "Voice: muted"}
        >
          {voiceOn ? "🔊" : "🔇"}
        </button>
      </div>

      <div className="askbot-messages" ref={scrollRef}>
        {messages.map((m, i) => (
          <div key={i} className={`chat-msg chat-msg-${m.from}`}>{m.text}</div>
        ))}
        {thinking && (
          <div className="chat-msg chat-msg-bot chat-typing"><span /><span /><span /></div>
        )}
      </div>

      {awaitingName ? (
        <div className="askbot-namerow">
          <input
            className="chat-input"
            placeholder="Your name…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") submitName(input); }}
            aria-label="Your name"
          />
          <button className="chat-chip" onClick={() => submitName("")}>Skip</button>
          <button className="chat-send" onClick={() => submitName(input)} aria-label="Submit name">→</button>
        </div>
      ) : (
        <>
          <div className="chat-suggestions">
            {FAQ_SUGGESTIONS.map((s) => (
              <button key={s} className="chat-chip" onClick={() => send(s)} disabled={thinking}>{s}</button>
            ))}
          </div>
          <form className="chat-input-row" onSubmit={(e) => { e.preventDefault(); send(input); }}>
            {SpeechRecognitionAPI && (
              <button
                type="button"
                className={`mic-btn ${listening ? "mic-btn-active" : ""}`}
                onClick={toggleMic}
                aria-label={listening ? "Stop listening" : "Ask by voice"}
                title="Ask by voice"
              >
                {listening ? "●" : "🎙️"}
              </button>
            )}
            <input
              className="chat-input"
              placeholder="Ask me a question — I'm Moinuddin Bot…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Ask a question about Moinuddin's resume"
              disabled={thinking}
            />
            <button className="chat-send" type="submit" aria-label="Send" disabled={thinking}>→</button>
          </form>
        </>
      )}
    </div>
  );
}


function Nav() {
  const [open, setOpen] = useState(false);
  const items = ["About", "Resume", "Skills", "Stack", "Experience", "Projects", "Contact"];
  return (
    <nav className="nav">
      <div className="wrap nav-inner">
        <a className="logo" href="#top">
          moinuddin<span>.dev</span>
        </a>
        <ul className="nav-links">
          {items.map((i) => (
            <li key={i}><a href={`#${i.toLowerCase()}`}>{i}</a></li>
          ))}
        </ul>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <a className="nav-cta" href={LINKS.resume} target="_blank" rel="noreferrer">
            Résumé ↓
          </a>
          <button
            className="nav-mobile-toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`burger ${open ? "burger-open" : ""}`} />
          </button>
        </div>
      </div>
      <div className={`nav-mobile-panel ${open ? "nav-mobile-panel-open" : ""}`}>
        {items.map((i) => (
          <a key={i} href={`#${i.toLowerCase()}`} onClick={() => setOpen(false)}>{i}</a>
        ))}
      </div>
    </nav>
  );
}

function Hero() {
  const lines = [
    "$ whoami",
    "> Moinuddin Mohammad — Software Engineer",
    "$ focus --list",
    "> backend systems, distributed architecture, DSA",
    "$ status",
    "> open to SDE roles",
  ];
  const { out, done } = useTyped(lines, 22);

  return (
    <section className="hero" id="top">
      <NodeGraph />
      <div className="wrap hero-grid">
        <div className="hero-in" style={{ animationDelay: "0ms" }}>
          <div className="eyebrow">Available for opportunities</div>
          <h1>
            Building systems that <span className="accent shimmer">scale</span>,
            not just ship.
          </h1>
          <p className="hero-sub">
            Software Engineer with a strong foundation in DSA and system
            design, focused on backend services and distributed
            architecture — from JWT-secured microservices to
            production-grade security testing.
          </p>
          <div className="hero-cta-row">
            <a className="btn btn-primary" href="#projects">View projects</a>
            <a className="btn btn-ghost" href={LINKS.resume} target="_blank" rel="noreferrer">
              Download résumé
            </a>
          </div>
          <div className="social-row">
            <a className="social-pill" href={LINKS.github} target="_blank" rel="noreferrer">↳ github</a>
            <a className="social-pill" href={LINKS.linkedin} target="_blank" rel="noreferrer">↳ linkedin</a>
            <a className="social-pill" href={LINKS.leetcode} target="_blank" rel="noreferrer">↳ leetcode</a>
          </div>
        </div>

        <div className="hero-in" style={{ animationDelay: "120ms" }}>
          <div className="term-card term-card-float">            <div className="term-bar">
              <span className="term-dot red" />
              <span className="term-dot yellow" />
              <span className="term-dot green" />
              <span className="term-title">moinuddin@portfolio: ~</span>
            </div>
            <div className="term-photo-wrap">
              <img src="./photo.jpg" alt="Portrait of Moinuddin Mohammad" />
              <div className="status-badge">
                <span className="status-dot" /> online
              </div>
            </div>
            <div style={{ padding: "16px 18px", fontFamily: "var(--font-mono)", fontSize: 12.5, color: "var(--text-muted)", minHeight: 128 }}>
              {lines.map((l, i) => (
                <div key={i} style={{ minHeight: 18, whiteSpace: "pre" }}>
                  {out[i] !== undefined ? out[i] : ""}
                  {!done && i === out.length - 1 ? <span className="caret">▊</span> : null}
                </div>
              ))}
            </div>
          </div>
          <AskBot />
        </div>
      </div>
    </section>
  );
}

function SectionHead({ num, title, accent, lede }) {
  return (
    <div className="section-head">
      <span className="section-num">{num}</span>
      <h2 className="section-title">
        {title} {accent && <span className="accent">{accent}</span>}
      </h2>
      {lede && <p className="section-lede">{lede}</p>}
    </div>
  );
}

function Stat({ num, suffix, label }) {
  const [ref, visible] = useReveal();
  const val = useCountUp(num, visible);
  return (
    <div className="stat" ref={ref}>
      <div className="stat-num">{val}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function About() {
  return (
    <section id="about">
      <div className="wrap about-grid">
        <Reveal>
          <SectionHead num="01 · about" title="Backend-leaning, " accent="systems-first" />
          <div className="about-text">
            <p>
              I got into engineering through problem solving — 250+ DSA
              problems in, the pattern that stuck was that good systems are
              won or lost in the architecture, not the feature list. That's
              where I spend most of my time: designing multi-tier services
              that hold up under real concurrent load, not just demo well.
            </p>
            <p>
              Recent work spans a microservices-based booking platform, a
              real-time EdTech app, an LLM-backed chatbot, and — through my
              Infosys Springboard internship — a web application security
              testing tool. Currently pursuing a B.Tech in Information
              Technology at GRIET, and leading a 100+ member coding club on
              the side.
            </p>
          </div>
        </Reveal>
        <div className="stat-list">
          <Stat num={250} suffix="+" label="DSA problems solved" />
          <Stat num={3} suffix="" label="production-style projects shipped" />
          <Stat num={100} suffix="+" label="participants led at coding events" />
        </div>
      </div>
    </section>
  );
}

const RESUME_ASSET = {
  name: "Mohammad Moinuddin — Résumé",
  issuer: "Updated",
  date: null,
  file: LINKS.resume,
  image: "./resume/thumb.jpg",
  full: "./resume/full.jpg",
};

function ResumeSection() {
  const [open, setOpen] = useState(false);
  return (
    <section id="resume">
      <div className="wrap">
        <Reveal>
          <SectionHead num="01b · résumé" title="Grab the " accent="one-pager" />
        </Reveal>
        <Reveal delay={80}>
          <div className="resume-card">
            <button
              className="resume-thumb-btn"
              onClick={() => setOpen(true)}
              aria-label="View résumé full size"
            >
              <img src={RESUME_ASSET.image} alt="Résumé preview" />
              <span className="cert-thumb-overlay">View full size ↗</span>
            </button>
            <div className="resume-info">
              <p className="resume-title">Mohammad Moinuddin — Résumé</p>
              <p className="cert-issuer">1 page · PDF · kept in sync with this site</p>
              <div className="resume-actions">
                <a className="btn btn-primary" href={LINKS.resume} download>
                  ⬇ Download PDF
                </a>
                <button className="btn btn-ghost" onClick={() => setOpen(true)}>
                  Preview
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
      {open && <CertLightbox cert={RESUME_ASSET} onClose={() => setOpen(false)} />}
    </section>
  );
}


function ProficiencyBar({ label, level, delay }) {
  const [ref, visible] = useReveal();
  return (
    <div className="prof-row" ref={ref}>
      <div className="prof-label">
        <span>{label}</span>
        <span className="prof-pct">{visible ? level : 0}%</span>
      </div>
      <div className="prof-track">
        <div
          className="prof-fill"
          style={{ width: visible ? `${level}%` : "0%", transitionDelay: `${delay}ms` }}
        />
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <Reveal><SectionHead num="02 · skills" title="Toolbox " accent="/stack" /></Reveal>
        <div className="skills-grid">
          {SKILLS.map((s, i) => (
            <Reveal delay={i * 60} key={s.label}>
              <div className="skill-card tilt-card">
                <h3>{s.label}</h3>
                <div className="tag-row">
                  {s.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="prof-learn-grid">
          <Reveal className="prof-panel">
            <h3 className="panel-subtitle">Self-rated proficiency</h3>
            {PROFICIENCY.map((p, i) => (
              <ProficiencyBar key={p.label} label={p.label} level={p.level} delay={i * 80} />
            ))}
          </Reveal>
          <Reveal delay={120} className="learn-panel">
            <h3 className="panel-subtitle">Currently leveling up in</h3>
            <ul className="learn-list">
              {CURRENTLY_LEARNING.map((l) => (
                <li key={l}><span className="learn-dot" />{l}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <Reveal><SectionHead num="03 · experience" title="Where I've " accent="worked" /></Reveal>
        <div className="timeline">
          {EXPERIENCE.map((e, i) => (
            <Reveal delay={i * 100} key={e.role + e.org} className="tl-item">
              <span className="tl-dot" />
              <div className="tl-head">
                <div>
                  <span className="tl-role">{e.role}</span>{" "}
                  <span className="tl-org">· {e.org}</span>
                </div>
                <span className="tl-date">{e.date}</span>
              </div>
              <ul className="tl-desc">
                {e.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TravelyArchitecture() {
  const boxStyle = { fill: "var(--bg-elevated-2)", stroke: "var(--border)", strokeWidth: 1.5 };
  const labelStyle = { fontFamily: "var(--font-mono)", fontSize: 12.5, fill: "var(--text)" };
  const subLabelStyle = { fontFamily: "var(--font-mono)", fontSize: 10, fill: "var(--text-dim)" };
  const lineStyle = { stroke: "var(--border)", strokeWidth: 1.5, fill: "none" };
  const accentLineStyle = { stroke: "var(--accent)", strokeWidth: 1.5, fill: "none", strokeDasharray: "4 3" };

  return (
    <div className="arch-card">
      <div className="term-bar">
        <span className="term-dot red" /><span className="term-dot yellow" /><span className="term-dot green" />
        <span className="term-title">travely — system architecture</span>
      </div>
      <div className="arch-body">
        <svg viewBox="0 0 640 400" className="arch-svg" role="img" aria-label="Travely system architecture diagram">
          <rect x="220" y="16" width="200" height="50" rx="8" style={boxStyle} />
          <text x="320" y="38" textAnchor="middle" style={labelStyle}>React Client</text>
          <text x="320" y="54" textAnchor="middle" style={subLabelStyle}>web · mobile-responsive</text>

          <path d="M320,66 L320,96" style={lineStyle} />

          <rect x="220" y="98" width="200" height="46" rx="8" style={{ ...boxStyle, stroke: "var(--accent-dim)" }} />
          <text x="320" y="126" textAnchor="middle" style={labelStyle}>API Gateway</text>

          <path d="M270,144 L105,178" style={lineStyle} />
          <path d="M320,144 L320,178" style={lineStyle} />
          <path d="M370,144 L535,178" style={lineStyle} />

          <rect x="20" y="180" width="170" height="58" rx="8" style={boxStyle} />
          <text x="105" y="204" textAnchor="middle" style={labelStyle}>Auth Service</text>
          <text x="105" y="220" textAnchor="middle" style={subLabelStyle}>JWT issue · verify</text>

          <rect x="235" y="180" width="170" height="58" rx="8" style={boxStyle} />
          <text x="320" y="204" textAnchor="middle" style={labelStyle}>Booking Service</text>
          <text x="320" y="220" textAnchor="middle" style={subLabelStyle}>availability · orders</text>

          <rect x="450" y="180" width="170" height="58" rx="8" style={boxStyle} />
          <text x="535" y="204" textAnchor="middle" style={labelStyle}>Payment & Notify</text>
          <text x="535" y="220" textAnchor="middle" style={subLabelStyle}>transactions · alerts</text>

          <path d="M105,238 L300,290" style={lineStyle} />
          <path d="M320,238 L320,290" style={lineStyle} />
          <path d="M535,238 L340,290" style={lineStyle} />

          <rect x="220" y="292" width="200" height="50" rx="8" style={{ ...boxStyle, stroke: "var(--teal)" }} />
          <text x="320" y="314" textAnchor="middle" style={labelStyle}>MongoDB Cluster</text>
          <text x="320" y="330" textAnchor="middle" style={subLabelStyle}>users · bookings · payments</text>

          <path d="M190,209 L235,209" style={accentLineStyle} />
          <text x="212" y="200" textAnchor="middle" style={{ fontFamily: "var(--font-mono)", fontSize: 9, fill: "var(--accent)" }}>token</text>

          <text x="320" y="368" textAnchor="middle" style={{ ...subLabelStyle, fontSize: 11 }}>
            Modular services behind one gateway — each independently deployable, none a single point of failure.
          </text>
        </svg>
      </div>
    </div>
  );
}

function ProjectCard({ p }) {
  const ref = useRef(null);
  function handleMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }
  return (
    <div className="project-card tilt-card" ref={ref} onMouseMove={handleMove}>
      <div className="term-bar">
        <span className="term-dot red" />
        <span className="term-dot yellow" />
        <span className="term-dot green" />
        <span className="term-title">{p.file}</span>
      </div>
      <div className="project-body">
        <div className="project-title">{p.title}</div>
        <div className="project-year">{p.subtitle} · {p.year}</div>
        <p className="project-desc">{p.desc}</p>
        <div className="project-tags">
          {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
        </div>
        <div className="project-links">
          {p.github ? (
            <a className="project-link" href={p.github} target="_blank" rel="noreferrer">View code →</a>
          ) : (
            <span className="project-link disabled">Repo private</span>
          )}
          {p.live && (
            <a className="project-link" href={p.live} target="_blank" rel="noreferrer">Live demo →</a>
          )}
        </div>
      </div>
    </div>
  );
}

// Illustrative only — Travely's public repo currently contains just a
// README with no source pushed yet, so this is NOT pulled from real code.
// It's a representative sample of coding style/conventions, clearly
// labeled as such. Swap in a real snippet (via fetch from GitHub, or
// pasted directly) once source is pushed to the repo.
const CODE_SNIPPET = {
  file: "middleware/auth.js",
  language: "JavaScript (Node / Express)",
  code: `// JWT auth middleware — verifies token, attaches user, and
// fails closed on any error rather than defaulting to "allowed".
const jwt = require("jsonwebtoken");

function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: "Missing auth token" });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.sub, role: payload.role };
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

module.exports = { requireAuth };`,
};

function CodeSnippet() {
  return (
    <div className="snippet-card">
      <div className="term-bar">
        <span className="term-dot red" /><span className="term-dot yellow" /><span className="term-dot green" />
        <span className="term-title">{CODE_SNIPPET.file}</span>
      </div>
      <pre className="snippet-pre"><code>{CODE_SNIPPET.code}</code></pre>
      <div className="snippet-footer">
        <span>{CODE_SNIPPET.language}</span>
        <span className="snippet-note">Illustrative sample — not pulled from a live repo</span>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <Reveal>
          <SectionHead
            num="04 · projects"
            title="Things I've "
            accent="built"
            lede="Three projects that cover the stack — a scalable backend, a real-time frontend-heavy app, and an AI-integrated system."
          />
        </Reveal>
        <div className="project-grid">
          {PROJECTS.map((p, i) => (
            <Reveal delay={i * 90} key={p.title}><ProjectCard p={p} /></Reveal>
          ))}
        </div>
        <div className="showcase-grid">
          <Reveal delay={100}><TravelyArchitecture /></Reveal>
          <Reveal delay={160}><CodeSnippet /></Reveal>
        </div>
      </div>
    </section>
  );
}

function CertLightbox({ cert, onClose }) {
  useEffect(() => {
    function onKey(e) { if (e.key === "Escape") onClose(); }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!cert) return null;

  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <div className="lightbox-panel" onClick={(e) => e.stopPropagation()}>
        <div className="term-bar">
          <span className="term-dot red" onClick={onClose} style={{ cursor: "pointer" }} />
          <span className="term-dot yellow" />
          <span className="term-dot green" />
          <span className="term-title">{cert.name}</span>
          <button className="lightbox-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="lightbox-image-wrap">
          <img src={cert.full || cert.image} alt={`${cert.name} certificate`} />
        </div>
        <div className="lightbox-footer">
          <div>
            <p className="cert-name" style={{ margin: 0 }}>{cert.name}</p>
            <p className="cert-issuer" style={{ margin: 0 }}>
              {cert.issuer}{cert.date ? ` · ${cert.date}` : ""}
            </p>
          </div>
          {cert.file && (
            <a className="btn btn-ghost" href={cert.file} target="_blank" rel="noreferrer">
              Open original PDF ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// Add real quotes here (e.g. from your Infosys mentor, a professor, or a
// club member) to show them on the site. Left empty by default — the
// section auto-hides when this array is empty, so nothing fake-looking
// ever ships by accident. Example shape:
// { quote: "Great to work with...", name: "Jane Doe", role: "Senior Engineer, Infosys" }
const TESTIMONIALS = [];

function Testimonials() {
  if (!TESTIMONIALS.length) return null;
  return (
    <section id="testimonials">
      <div className="wrap">
        <Reveal>
          <SectionHead num="05b · testimonials" title="What people " accent="say" />
        </Reveal>
        <div className="testimonial-grid">
          {TESTIMONIALS.map((t, i) => (
            <Reveal delay={i * 80} key={t.name}>
              <div className="testimonial-card">
                <p className="testimonial-quote">"{t.quote}"</p>
                <p className="testimonial-name">{t.name}</p>
                <p className="testimonial-role">{t.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  const [active, setActive] = useState(null);

  return (
    <section id="certifications">
      <div className="wrap">
        <Reveal>
          <SectionHead
            num="05 · certifications"
            title="Credentials "
            accent="on file"
            lede="Tap any certificate thumbnail to view the full image."
          />
        </Reveal>
        <div className="cert-grid">
          {CERTS.map((c, i) => {
            const clickable = !!c.image;
            const Tag = clickable ? "button" : "div";
            const clickProps = clickable
              ? { onClick: () => setActive(c), type: "button" }
              : {};
            return (
              <Reveal delay={i * 55} key={c.name}>
                <Tag
                  className={`cert-card ${clickable ? "cert-card-link" : ""} ${c.image ? "cert-card-media" : ""}`}
                  {...clickProps}
                >
                  {c.image ? (
                    <span className="cert-thumb">
                      <img src={c.image} alt={`${c.name} certificate preview`} loading="lazy" />
                      <span className="cert-thumb-overlay">View image ↗</span>
                    </span>
                  ) : (
                    <span className="cert-icon">▣</span>
                  )}
                  <div className="cert-body">
                    <p className="cert-name">{c.name}</p>
                    <p className="cert-issuer">
                      {c.issuer}{c.date ? ` · ${c.date}` : ""}
                    </p>
                  </div>
                </Tag>
              </Reveal>
            );
          })}
        </div>
      </div>
      <CertLightbox cert={active} onClose={() => setActive(null)} />
    </section>
  );
}

function downloadVCard() {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Mohammad;Moinuddin;;;",
    "FN:Mohammad Moinuddin",
    "TITLE:Software Engineer",
    `TEL;TYPE=CELL:${LINKS.phone}`,
    `EMAIL:${LINKS.email}`,
    `URL:${LINKS.linkedin}`,
    `URL:${LINKS.github}`,
    "END:VCARD",
  ].join("\n");
  const blob = new Blob([vcard], { type: "text/vcard" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Mohammad-Moinuddin.vcf";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <Reveal>
          <div className="contact-card">
            <h2>Let's build something worth shipping.</h2>
            <p>Open to SDE roles and interesting backend/systems problems — reach out any time.</p>
            <div className="contact-links">
              <a className="btn btn-primary" href={`mailto:${LINKS.email}`}>Email me</a>
              <a className="btn btn-ghost" href={`tel:${LINKS.phone.replace(/\s/g, "")}`}>{LINKS.phone}</a>
              <a className="btn btn-ghost" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn btn-ghost" href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="btn btn-ghost" href={LINKS.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
              <button className="btn btn-ghost" onClick={downloadVCard}>📇 Save contact</button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <WelcomeIntro />
      <div className="bg-grid" aria-hidden="true" />
      <Nav />
      <Hero />
      <TechMarquee />
      <hr className="rule" />
      <About />
      <hr className="rule" />
      <ResumeSection />
      <hr className="rule" />
      <Skills />
      <TechStack />
      <DevStats />
      <hr className="rule" />
      <Experience />
      <hr className="rule" />
      <Projects />
      <hr className="rule" />
      <Certifications />
      <Testimonials />
      <InteractiveTerminal />
      <Contact />
      <BackToTop />
      <footer>
        © {new Date().getFullYear()} Moinuddin Mohammad · built with React ·{" "}
        <a href={LINKS.github} target="_blank" rel="noreferrer">source on GitHub</a>
      </footer>
    </>
  );
}
