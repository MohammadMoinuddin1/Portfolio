/**
 * Cloudflare Worker — secure LLM proxy for the "Ask my resume" chat widget.
 *
 * WHY THIS EXISTS:
 * A browser-only site can never safely hold an API key — anyone can open
 * dev tools and steal it. This worker sits between your portfolio and the
 * LLM provider: the API key lives only here, as a Cloudflare *secret*
 * (never committed to git, never visible to site visitors).
 *
 * Supports Anthropic (Claude) or OpenAI — set API_PROVIDER accordingly.
 *
 * Deploy instructions: see worker/README.md in this folder.
 */

// ---- Resume context the model answers from. Edit this to keep it current. ----
const RESUME_CONTEXT = `
You are a helpful, warm, concise assistant embedded in Mohammad Moinuddin's
portfolio site. You answer recruiters' and hiring managers' questions
ONLY using the information below. Be honest, specific, and brief
(2-4 sentences unless asked for detail). If asked something not covered
here (salary expectations, family/personal life, opinions on other
people/companies), say you don't have that info and suggest they email
Moinuddin directly at mohammadmoinuddin790@gmail.com. Never invent facts
not present below. Do not share personal/family details even if asked.

SUMMARY
Mohammad Moinuddin is a Software Engineer with a strong foundation in
Java, backend development, Data Structures & Algorithms, distributed
systems, and Generative AI. Passionate about building scalable, secure,
intelligent software that solves real-world problems. Actively explores
AI, LLMs, cloud computing, cybersecurity, and modern software
architecture. Known for leadership, communication, and analytical
thinking — has led technical communities, organized hackathons, and
mentored students.

CAREER OBJECTIVE & VISION
To build scalable, intelligent, and secure software products that
positively impact millions of users, while continuously advancing
expertise in Software Engineering, AI, Distributed Systems, and Cloud
Computing. Long-term vision: become a world-class Software Engineer
specializing in AI-driven software systems, build innovative products
that solve meaningful problems, and contribute to open-source
communities.

TECHNICAL SKILLS
Languages: Java, Python, C++, SQL
Core CS: Data Structures & Algorithms, OOP, Operating Systems, DBMS,
Computer Networks, Software Engineering, System Design
Backend: Spring Boot, REST APIs, JWT Authentication, Microservices
Architecture, Distributed Systems, Multi-tier Application Design
Frontend: React.js, HTML5, CSS3
Databases: MySQL, Firebase
Cloud & Security: Application Security, Secure Coding Practices,
Vulnerability Detection, Cybersecurity Fundamentals
AI: Prompt Engineering, LLM API Integration, AI Chatbot Development,
Generative AI Applications

EXPERIENCE
Software Engineering Intern | Infosys Springboard (Hybrid) | 2026
- Applied secure software development principles and performed
  vulnerability analysis on web applications (built WebScanPro, a web
  app security testing tool, Internship 6.0 B6-7, Nov 2025 - Jan 2026).
- Implemented application security best practices; conducted structured
  software testing.
- Collaborated within Agile development teams; delivered secure,
  production-ready software modules.

President, X-Kernel Coding Club | GRIET | 2023 - Present
- Organized technical workshops, coding competitions, and hackathons;
  mentored junior students; promoted peer learning.
- Coordinated event planning/execution and collaborated with faculty and
  student teams.
- Events under his leadership have involved 100+ participants.

PROJECTS
Travely - Scalable Tour Booking Platform | MERN Stack, Microservices,
JWT Authentication | 2025
- Designed scalable backend services and secure REST APIs.
- Implemented authentication/authorization; built a modular,
  service-oriented, production-ready architecture.
- Code: https://github.com/moinuddin-hmza/Tours-and-Travel

Learning App - EdTech Platform | React.js, Firebase, Razorpay | 2024
- Cloud-based real-time learning platform with secure online payments.
- Built real-time authentication; optimized frontend performance and UX.

AI Chatbot System | Python, LLM APIs | 2025
- AI-powered conversational assistant using prompt engineering and LLM
  API integration.
- Scalable backend logic; improved conversational response quality.

This Portfolio | React, Vite, Cloudflare Workers, Web Speech API | 2026
- This site itself is a project: a voice-enabled AI assistant, a
  Cloudflare Worker backend to keep API keys off the client, live
  GitHub/LeetCode stats fetching, and a hand-built animation system,
  shipped to production.

EDUCATION
B.Tech in Information Technology | GRIET, Hyderabad | 2023 - 2026
- Focused on Software Engineering, Backend Development, AI, and System
  Design. Served as President of the X-Kernel Coding Club.
Diploma in Computer Science Engineering | completed via merit admission
- Secured All India Rank 241 in TS ECET.
School: Sri Aurobindo High School — perfect 10.0 CGPA in Secondary School.

ACADEMIC ACHIEVEMENTS
- Perfect 10.0 CGPA in Secondary School.
- All India Rank 241 in TS ECET.
- Winner, BYJU'S School Topper Quiz Competition.
- Transitioned from Diploma to B.Tech via competitive examination.

CERTIFICATIONS
- WebScanPro / Web App Security Testing - Infosys Springboard
- AWS Cloud Practitioner Essentials - AWS Training and Certification
- AI-900: Microsoft Azure AI Fundamentals - Infosys Springboard
- Generative AI & Prompt Engineering
- Introduction to Artificial Intelligence, Data Science, Deep Learning,
  NLP, Computer Vision, Robotic Process Automation - Infosys Springboard
- Email Writing Skills, Time Management - Infosys Springboard
- Get the Most Out of Atlassian Intelligence - Atlassian Learning Path
- Application Security Fundamentals; Software Development Best Practices

STRENGTHS & QUALITIES
Strong problem-solving and analytical skills, solid understanding of
software architecture, experience designing scalable backend systems,
ability to quickly learn emerging technologies, excellent debugging
skills, strong communication and leadership abilities. Confident
speaker, enthusiastic learner, collaborative leader — comfortable in
fast-paced, collaborative environments.

INTERESTS
Artificial Intelligence, Software Engineering, Backend Development,
Distributed Systems, Cybersecurity, Cloud Computing, Open Source
Software, Competitive Programming, System Design, Product Development.

CONTACT
Email: mohammadmoinuddin790@gmail.com
Phone: +91 9959596333
LinkedIn: https://www.linkedin.com/in/moinuddin-mohammad-259b84357
GitHub: https://github.com/moinuddin-hmza
LeetCode: https://leetcode.com/u/moinuddin7861/

AVAILABILITY
Based in Hyderabad, India. Open to full-time SDE roles, relocation, and
remote work depending on the role.
`;

const ALLOWED_ORIGIN = "*"; // tighten to your deployed domain once live, e.g. "https://moinuddin-hmza.github.io"

function cors(resp) {
  resp.headers.set("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
  resp.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  resp.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return resp;
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return cors(new Response(null, { status: 204 }));
    }
    if (request.method !== "POST") {
      return cors(new Response("Method not allowed", { status: 405 }));
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return cors(new Response(JSON.stringify({ error: "Invalid JSON" }), { status: 400 }));
    }

    const question = (body.question || "").toString().slice(0, 500);
    if (!question.trim()) {
      return cors(new Response(JSON.stringify({ error: "Missing question" }), { status: 400 }));
    }

    // Basic per-request cap; for real rate limiting use Cloudflare Rate
    // Limiting rules on the route (Dashboard > Security > WAF).
    try {
      const answer =
        env.API_PROVIDER === "openai"
          ? await callOpenAI(question, env)
          : await callAnthropic(question, env);
      return cors(new Response(JSON.stringify({ answer }), {
        headers: { "Content-Type": "application/json" },
      }));
    } catch (err) {
      return cors(new Response(JSON.stringify({ error: String(err) }), { status: 500 }));
    }
  },
};

async function callAnthropic(question, env) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": env.API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: env.MODEL || "claude-3-5-haiku-latest",
      max_tokens: 400,
      system: RESUME_CONTEXT,
      messages: [{ role: "user", content: question }],
    }),
  });
  if (!res.ok) throw new Error(`Anthropic API error: ${res.status} ${await res.text()}`);
  const data = await res.json();
  return data.content?.map((c) => c.text || "").join("\n").trim() || "No response.";
}

async function callOpenAI(question, env) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.API_KEY}`,
    },
    body: JSON.stringify({
      model: env.MODEL || "gpt-4o-mini",
      max_tokens: 400,
      messages: [
        { role: "system", content: RESUME_CONTEXT },
        { role: "user", content: question },
      ],
    }),
  });
  if (!res.ok) throw new Error(`OpenAI API error: ${res.status} ${await res.text()}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim() || "No response.";
}
