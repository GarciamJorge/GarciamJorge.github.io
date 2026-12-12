// Work, education, and certifications, in the same order as the résumé.
//
// Work fields: role, org, location, period (shown in the left column;
// if it's empty, "type" shows there instead), points (bullet list).

export const work = [
  {
    role: "Farm Robotics AI Assistant",
    org: "Hartnell College, Farm Robotics",
    location: "Salinas, CA",
    period: "",
    type: "Part-time",
    points: [
      "Supported AI development for the farm-ng Amiga autonomous field robot in Hartnell's ag-robotics program.",
      "Worked alongside the robotics team on software and on-robot testing for agricultural autonomy tasks.",
    ],
  },
  {
    role: "AI Developer Intern",
    org: "CUE Astrology",
    location: "iOS app",
    period: "2024–2026",
    points: [
      "Built and maintained topic-based AI chats (Cars, Travel, Saturn Insights, Music, Education, and more) that use OpenAI tool calling and MongoDB to match recommendations to each user's astrology and numerology profile.",
      "Built CUEfacts, a retrieval-augmented (RAG) chatbot module inside the CUE-AI Flask backend.",
      "Tested and validated model outputs for accuracy before shipping features to the production iOS app.",
    ],
  },
  {
    role: "Electronics Micro-Intern",
    org: "Hartnell College, STEM Micro-Internship",
    location: "Salinas, CA",
    period: "",
    type: "Internship",
    points: ["Built and tested Arduino circuits, soldered electronics, and debugged signals with an oscilloscope."],
  },
  {
    role: "Weight Analysis",
    org: "C.D.K Agriculture",
    location: "Oxnard, CA",
    period: "2018–2020",
    points: [
      "Performed weight analysis to ensure accurate measurements and compliance with industry standards.",
      "Turned weight data into actionable insights that improved operational efficiency and reduced waste.",
    ],
  },
];

export const education = [
  {
    school: "CSU Monterey Bay",
    degree: "B.S. Computer Science, Data Science concentration",
    period: "Aug 2026–present",
    note: "Entered as a junior through the AS-T Computer Science transfer pathway.",
  },
  {
    school: "Hartnell College",
    degree: "A.S.-T Computer Science, A.S. Mathematics, A.A. Business Administration, A.A. Economics",
    period: "2020–May 2026",
    note: "",
  },
];

export const certifications = [
  {
    name: "Fundamentals of Deep Learning",
    issuer: "NVIDIA Deep Learning Institute",
    period: "March 2026",
    note: "",
  },
  {
    name: "FinTech Certificate",
    issuer: "UC Berkeley",
    period: "2023–2024",
    note: "Python, unsupervised learning, time-series forecasting, supervised learning, neural networks and deep learning, algorithmic trading, and robo-advisors.",
  },
];
