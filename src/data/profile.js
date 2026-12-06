// Everything about YOU lives here. Edit this file to change the text on the
// page; the components read from it and never need to change.

export const profile = {
  name: "Jorge Miguel Garcia",
  fullName: "Jorge Miguel Garcia",
  firstName: "Jorge",
  middleName: "Miguel",
  lastName: "Garcia",
  tagline: "I build AI agents that work in software and out in the field.",

  // The three career routes shown under the tagline. Each one jumps to
  // the matching project filter.
  routes: [
    { label: "AI agent engineering", category: "AI agents" },
    { label: "Robotics & autonomy", category: "Robotics" },
    { label: "ML & data", category: "Data and ML" },
  ],
  intro:
    "Computer science student at CSU Monterey Bay with hands-on experience in agricultural robotics, ROS\u00a02, computer vision, and AI agent systems. Based in Soledad, California.",

  about: [
    "I'm a computer science student at CSU Monterey Bay with a concentration in data science. I came in as a junior after earning four associate degrees at Hartnell College, in computer science, mathematics, business administration, and economics.",
    "Agriculture came first. I spent two years doing weight analysis for C.D.K Agriculture in Oxnard before moving into computing. Now I build agentic AI: software agents that plan and use tools, and embodied agents that do the same work through a robot. That has meant AI chat agents and a RAG pipeline for a production iOS app, a multi-agent research system of my own, and AI work on the farm-ng Amiga field robot at Hartnell.",
    "I speak English and Spanish fluently.",
  ],

  // Swap in your own photo: put it in public/images/ and change this path.
  photo: "images/profile.svg",
  photoAlt: "Portrait of Jorge Miguel Garcia",

  // Your résumé lives at public/resume.pdf. Replace that file to update it.
  resume: "resume.pdf",

  // Optional: a résumé per project filter. Put each PDF in public/ and add
  // its file name here. While a category has none, its link falls back to
  // the main résumé above.
  resumeByCategory: {
    "AI agents": "", // e.g. "resume-ai-agents.pdf"
    Robotics: "", // e.g. "resume-robotics.pdf"
    "Data and ML": "", // e.g. "resume-analyst.pdf"
    Software: "",
  },

  email: "jmgarciv4@gmail.com",
  github: "https://github.com/Jvvne",
  linkedin: "https://www.linkedin.com/in/jorgem-garcia-54b4162b8/",

  contactNote:
    "I'm open to internships in AI agent engineering, robotics and autonomy, or machine learning and data, whether the work runs in software or on a robot. Email is the fastest way to reach me.",
};
