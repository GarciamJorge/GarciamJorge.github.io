// One object per project, in the order they appear on the page.
// Shipped work comes first. Keep it at 7 projects: if you add one,
// merge or drop another.
//
// Every card shows the same five parts:
//   problem      what needed solving
//   built        what you built
//   result       the outcome, with a number when you have one
//   technologies the stack
//   repository / live   links ("" hides the button)
//
// Other fields:
//   id, title, category (drives the filter buttons), period, status,
//   role, image (inside public/), liveLabel (button text for "live"),
//   featured (true for the one large card at the top),
//   details + highlights (optional, shown in the "More details" dialog)

export const projects = [
  {
    id: "cuechats",
    title: "CUEchats AI chat agents",
    category: "AI agents",
    featured: true,
    period: "2024–2026",
    role: "AI developer intern, CUE Astrology",
    problem:
      "CUE Astrology's iOS app needed AI chats that give each user recommendations based on their own astrology and numerology profile, not generic answers.",
    built:
      "Topic-specific chat agents in a Flask backend. Each one uses OpenAI tool calling to run Python functions against MongoDB: a shared function builds the user's profile from their birthdate, and topic functions return the matching cars, travel spots, music, schools, or Saturn guidance. I also moved the chats to OpenAI's newer tool-calling API.",
    result:
      "Worked on 7 chats for the production iOS app (Cars, Travel, Saturn Insights, Music, Education, Vedic Astrology, Support), with outputs tested before each release.",
    details: [
      "Each chat has its own system instructions, OpenAI tool definitions, and Python functions. Every chat starts from the user's birthdate: a shared function works out their Chinese zodiac sign, Western sign, and life path number, and which signs are friendly, neutral, or not recommended for them.",
      "The Travel chat uses GPT to rank matching places by popularity and serves them five at a time from a session cache so results don't repeat. Saturn Insights calculates the user's Saturn placement from their birthdate, then answers from a Saturn database. All chats check the user's membership and reply in their chosen language.",
    ],
    highlights: [],
    image: "images/cuechats.svg",
    technologies: ["Python", "Flask", "OpenAI API (tool calling)", "MongoDB", "Docker"],
    repository: "",
    live: "https://apps.apple.com/us/app/cue-astrology/id6499107303",
    liveLabel: "See the app",
  },
  {
    id: "cuefacts",
    title: "CUEfacts RAG pipeline",
    category: "AI agents",
    period: "2026",
    role: "AI developer intern, CUE Astrology",
    problem:
      "The CUE team wanted a chatbot that answers from a large PDF archive of posts instead of the model's general knowledge.",
    built:
      "An end-to-end retrieval-augmented generation (RAG) pipeline as a Flask module. A parser splits the PDF into timestamped records, OpenAI embeddings go into a ChromaDB vector store, and each question retrieves the closest records and passes them to GPT-4o-mini to write the answer. Built on the OpenAI API directly, without LangChain.",
    result: "1,669 timestamped records indexed and searchable inside the CUE-AI backend.",
    details: [
      "The pipeline runs in separate steps: prepare the data, populate the database, and query it. Switching the source from plain text to structured JSON let each record keep its timestamp as vector metadata, and the query step passes that metadata to the model along with each retrieved record.",
    ],
    highlights: [],
    image: "images/cuefacts.svg",
    technologies: ["Python", "Flask", "ChromaDB", "OpenAI embeddings", "GPT-4o-mini"],
    repository: "",
    live: "",
  },
  {
    id: "foundation22",
    title: "Foundation22 multi-agent system",
    category: "AI agents",
    status: "In progress",
    period: "2026",
    role: "Personal project",
    problem:
      "I wanted research and school agents that answer from my own library of large PDF archives, where many pages are screenshots instead of text.",
    built:
      "An orchestrator agent (Claude Code) that routes tasks to research and school subagents. The research agent searches a ChromaDB collection and cites every source. The ingest pipeline picks text extraction or OCR page by page, splits on post boundaries, and logs progress in SQLite so interrupted runs resume.",
    result: "8,871 records from six archives (about 190 MB in all), with zero duplicates across re-runs.",
    details: [],
    highlights: [],
    image: "images/foundation22.svg",
    technologies: ["Python", "Claude Code", "ChromaDB", "PyMuPDF", "Tesseract OCR", "SQLite"],
    repository: "",
    live: "",
  },
  {
    id: "farm-robot",
    title: "CSUMB farm robotics team",
    category: "Robotics",
    status: "In progress",
    period: "2026–present",
    role: "Robotics software, CSUMB engineering club",
    problem:
      "The club's competition robot needs software that carries over when the competition task changes from year to year.",
    built:
      "I'm building a reusable ROS 2 structure for communication, autonomy, and computer vision around the team's robot arm, with YOLO for detection. This year's task is a soil tester.",
    result: "In progress for the 2026–27 competition.",
    details: [],
    highlights: [],
    image: "images/farm-robot.svg",
    technologies: ["ROS 2", "Python", "YOLO"],
    repository: "",
    live: "",
  },
  {
    id: "dnn-classifier",
    title: "Deep neural network classifier",
    category: "Data and ML",
    period: "2024",
    role: "Machine learning project",
    problem: "A venture fund wanted to predict which funding applicants would succeed.",
    built:
      "A binary-classification neural network in TensorFlow and Keras, with encoding and scaling in scikit-learn, followed by three optimization rounds that tested more neurons, more layers, other activations, and dropped features.",
    result: "72.96% test accuracy across 34,000+ organizations, compared against three optimized versions.",
    details: [],
    highlights: [],
    image: "images/dnn-classifier.svg",
    technologies: ["Python", "TensorFlow", "Keras", "scikit-learn", "Google Colab"],
    repository: "https://github.com/Jvvne/DeepClassification-Analysis",
    live: "",
  },
  {
    id: "trivia",
    title: "Trivia study guide app",
    category: "Software",
    status: "In progress",
    period: "Fall 2026",
    role: "Team of three, CST 338 Software Design",
    problem: "Students need a simple way to quiz themselves on a subject with real questions.",
    built:
      "A JavaFX desktop app using questions from the Open Trivia Database. I own accounts: registration, login, and the users table the question bank and quiz engine build on, with duplicate-username checks, DAO tests, and seed users for my teammates.",
    result: "In progress for Fall 2026.",
    details: [],
    highlights: [],
    image: "images/trivia.svg",
    technologies: ["Java", "JavaFX", "SQL", "Open Trivia DB API"],
    // Class repo: https://github.com/cst338-fa26/p2-javafx-s2-group-02
    // Only add it here if visitors can open it (class repos are often private).
    repository: "",
    live: "",
  },
  {
    id: "shelter",
    title: "Sonoma County shelter stays",
    category: "Data and ML",
    period: "Fall 2026",
    role: "Group project, CST 383 Data Science",
    problem: "How long do animals stay at the Sonoma County animal shelter, and which animals wait the longest?",
    built:
      "A group analysis of the county's shelter dataset in a shared Colab notebook. I built the visualizations for two variables: sex and date of birth.",
    result: "Group report for CST 383, written by a team of four.", // TODO: swap in your key finding
    details: [],
    highlights: [],
    image: "images/shelter.svg",
    technologies: ["Python", "NumPy", "Google Colab"],
    repository: "",
    live: "",
  },
];
