export const content = {
  hero: {
    name: "Mujahid Vhora",
    tagline: "Full-stack engineer (Next.js, Node.js, TypeScript, PostgreSQL) with a security mindset. Based in Ahmedabad, India.",
    links: {
      resume: "/resume.pdf",
      email: "mailto:mujahid.vhora@email.com", // TODO: Replace with real email
      github: "https://github.com/mujahid313v",
      linkedin: "https://linkedin.com/in/mujahid007",
    },
  },
  projects: [
    {
      title: "Daily Mood Tracker",
      summary: "Full-stack Next.js + PostgreSQL app with authentication and an admin dashboard.",
      role: "Full-Stack Developer",
      stack: "Next.js, Tailwind CSS, PostgreSQL, Prisma",
      highlight: "Implemented secure user authentication and a real-time admin dashboard.",
      links: {
        live: "https://daily-mood-tracker-omega.vercel.app",
        repo: "https://github.com/mujahid313v/Daily-mood-tracker"
      }
    },
    {
      title: "CyberShield-Toolkit v1.0.0",
      summary: "Beginner-friendly DEFENSIVE cybersecurity toolkit in Python (CLI).",
      role: "Lead Developer",
      stack: "Python, bcrypt, TOTP",
      highlight: "I found a 2FA lockout gap by manual testing that automated tests missed. Built with AI coding agents; I directed, tested and merged the work.",
      links: {
        repo: "https://github.com/mujahid313v/CyberShield-Toolkit"
      }
    }
  ],
  experience: [
    {
      company: "Pelquant",
      role: "Software Engineer, Full-Stack & AI",
      period: "Jan 2026 - Present",
      bullets: [
        "Developing REST APIs with Node.js/TypeScript on PostgreSQL.",
        "Integrating AI-powered features into live applications.",
        "Managing server-side validation, authentication, and security permissions."
      ]
    },
    {
      company: "LJ University",
      role: "BCA",
      period: "2023 - 2026",
      bullets: [
        "TODO: Add relevant coursework or achievements."
      ]
    }
  ],
  skills: {
    frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    backend: ["Node.js", "Express", "Python"],
    databases: ["PostgreSQL", "Prisma"],
    devops: ["Docker", "Git", "GitHub Actions"],
    security: ["Auth", "Bcrypt", "TOTP"]
  },
  about: "TODO: Write your personal introduction in 4-6 sentences. Keep it professional, first-person, and avoid buzzwords. Describe your journey, your focus on security, and what drives you as a developer."
};
