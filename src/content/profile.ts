import { caseStudies, experiences, type CaseStudy } from "./showcase.ts";
import { recentProjects } from "./recent-projects.ts";

export const profile = {
  name: "Siddhartha Goswami",
  role: "AI Engineer · 4th-year Mathematics & Computing · IIT Roorkee",
  education:
    "4th-year BS–MS Mathematics and Computing · IIT Roorkee · Aug 2023 – May 2028",
  location: "Roorkee, India",
  email: "sidgos010304@gmail.com",
  phone: "+91-8004927995",
  github: "https://github.com/sidg2hp",
  linkedin: "https://www.linkedin.com/in/siddhartha-goswami-1a83681b2/",
  portfolio: "https://sidg.dev/",
  intro:
    "Mathematics & Computing undergraduate at IIT Roorkee building AI systems, evaluating agent behavior, and exploring scientific machine learning. Experience spans recommendation reliability, hybrid retrieval, backend engineering, and numerical methods.",
  focus: ["Generative AI", "Agentic Systems", "RAG", "Machine Learning"],
};

const legacyProjects = [
  {
    number: "01",
    title: "Enterprise Knowledge Assistant",
    type: "Agentic GraphRAG · enterprise decision intelligence",
    description:
      "An agentic, evidence-first enterprise GraphRAG platform that routes domain-aware questions across retrieval and graph context before returning cited, inspectable answers with explicit abstention.",
    highlights: [
      "Built deterministic UTF-8 ingestion, paragraph-aware chunking, SHA-256 document metadata, and stable document/chunk citation IDs.",
      "Implemented a six-domain LangGraph agentic workflow with BM25-first retrieval, citation-linked GraphRAG entity/relation traversal, optional FAISS/vector and Ollama adapters, and a Neo4j projection path.",
      "Shipped deterministic Recall@5/MRR@5, citation-validity, groundedness-proxy, and abstention-accuracy evaluation, plus request-correlated JSON observability, Docker health checks, and CI.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "BM25",
      "FAISS",
      "Neo4j",
      "Ollama",
      "Next.js",
      "Docker",
      "pytest",
    ],
    link: "https://github.com/sidg2hp/enterprise-knowledge",
    category: "genai",
    accent: "lime",
  },
  {
    number: "02",
    title: "Video Blog App",
    type: "AI media pipeline & transcript RAG",
    description:
      "A full-stack platform that turns YouTube videos into searchable, long-form knowledge — from ingestion and audio extraction to grounded generation.",
    highlights: [
      "Built a full-stack AI platform automating YouTube ingestion and audio extraction to transcription and long-form article generation.",
      "Implemented transcript-based RAG for contextual question answering, semantic search, summarization, quiz generation, and interactive mind maps grounded in source video content.",
      "Engineered backend services for media processing, transcript indexing, AI inference, and CRUD workflows with authentication and persistent content management.",
    ],
    stack: ["Django", "AssemblyAI", "Ollama", "FFmpeg", "yt-dlp", "RAG"],
    link: "https://github.com/sidg2hp/Vid2Article",
    category: "genai",
    accent: "orange",
  },
  {
    number: "03",
    title: "FlixPulse",
    type: "Personalized recommendation engine",
    description:
      "A recommendation product built on 5.7M+ ratings, combining collaborative filtering with a fast, explainable product layer.",
    highlights: [
      "Developed an end-to-end recommendation system over 5.7M+ ratings from 21K+ users and 1.2K+ movies using SVD matrix factorization and item-based collaborative filtering.",
      "Built a FastAPI + React product layer with cached recommendations, explainable item similarity, and popularity-based cold-start fallbacks; achieved MAP@10 = 0.743 and NDCG@10 = 0.834.",
      "Evaluated RMSE, MAE, MAP@10, NDCG@10, Hit Rate, Coverage, and Diversity, achieving 99.96% user coverage.",
    ],
    stack: ["Python", "FastAPI", "React", "SVD", "KNN", "scikit-learn"],
    link: "https://github.com/sidg2hp/FlixPulse",
    category: "ml",
    accent: "blue",
  },
  {
    number: "04",
    title: "Hybrid DGM–Monte Carlo Option Pricing",
    type: "Scientific ML · quantitative finance",
    description:
      "A corrected, cost-aware neural–Monte Carlo pricing research artifact with independent pilot fitting, predictable martingale controls, and classical baselines.",
    highlights: [
      "Uses a DGM pricing surrogate with a predictable stochastic-integral control; coefficients are fitted on an independent pilot.",
      "The corrected CPU study executed 18 fresh models at dimensions 1, 5, and 10 and 1,872 pricing estimates.",
      "Central-scenario standard error fell roughly 4.5–5.4× versus plain MC; cheaper geometric controls remain faster. This is a screening study, not a state-of-the-art claim.",
    ],
    stack: [
      "Python",
      "PyTorch",
      "DGM",
      "PDEs",
      "Monte Carlo",
      "Automatic Differentiation",
    ],
    link: "https://github.com/sidg2hp/dgm-mc",
    category: "ml",
    accent: "violet",
  },
  {
    number: "05",
    title: "Kairon: Deep Research Dual-Agent System",
    type: "Agentic research prototype",
    description:
      "A focused dual-agent prototype that separates web research from answer drafting, using Tavily for retrieval and a local Ollama model for generation.",
    highlights: [
      "Research agent gathers current web information through TavilySearchResults.",
      "Drafting agent uses a retriever-backed workflow to turn gathered context into an answer.",
      "Small, clear codebase with separate agents, pipeline, utilities, and a runnable app; best presented as an agentic prototype rather than a production platform.",
    ],
    stack: ["Python", "LangChain", "Tavily", "Ollama", "FAISS", "Streamlit"],
    link: "https://github.com/sidg2hp/Deep-Research-Dual-Agent-System",
    category: "genai",
    accent: "purple",
  },
  {
    number: "06",
    title: "NetSentinel",
    type: "Systems programming · networking",
    description:
      "A concurrent TCP-based HTTP/HTTPS forward proxy in C with request parsing, domain filtering, logging, and CONNECT tunneling.",
    highlights: [
      "Uses POSIX sockets and a thread-per-connection concurrency model for simultaneous clients.",
      "Parses HTTP requests, supports HTTPS CONNECT tunneling, blocks configured domains with 403 responses, and logs client/request/status data.",
      "Includes a Makefile, modular headers/sources, and shell tests; the README notes no persistent keep-alive support and no TLS payload inspection.",
    ],
    stack: ["C", "POSIX Sockets", "pthreads", "HTTP", "HTTPS CONNECT", "Make"],
    link: "https://github.com/sidg2hp/NetSentineL",
    category: "systems",
    accent: "blue",
  },
  {
    number: "07",
    title: "Multimodal Property Valuation",
    type: "Multimodal ML research",
    description:
      "A research comparison that fuses tabular housing attributes with ResNet18 satellite-image embeddings to estimate property prices.",
    highlights: [
      "Uses leakage-safe preprocessing, train-only fitting, lazy image loading, and a PyTorch fusion model combining structured and visual features.",
      "The repo reports R² ≈ 0.822 for fusion versus 0.8964 for a tabular gradient-boosting baseline and ≈ 0.567 for image-only; the visual signal is useful but not yet better than tabular data.",
      "Strong discussion of limitations including spatial bias, static imagery, capture-date mismatch, and the need for attention or temporal modeling.",
    ],
    stack: [
      "Python",
      "PyTorch",
      "ResNet18",
      "scikit-learn",
      "Pandas",
      "Satellite Imagery",
    ],
    link: "https://github.com/sidg2hp/MULTIMODAL-SAT-IMG",
    category: "ml",
    accent: "teal",
  },
];

function toDesktopProject(project: CaseStudy) {
  return {
    number: project.id,
    title: project.title,
    type: project.subtitle,
    description: project.description,
    highlights: [project.approach, project.evidence, project.limitation],
    stack: project.stack,
    link: project.repo,
    category:
      project.category === "Agents & retrieval"
        ? "genai"
        : ["Systems", "Research"].includes(project.category)
          ? "systems"
          : "ml",
    accent: "lime",
  };
}

export const projects = [
  ...caseStudies
    .filter((project) =>
      [
        "cashflow-copilot",
        "p2p-web-share",
        "agentguard",
        "boundary",
        "docqa",
        "echomind",
        "instrumentation",
        "setu",
        "dynamic-ev",
        "stochastic-rates",
        "vid2article",
      ].includes(project.id),
    )
    .map(toDesktopProject),
  ...legacyProjects.filter(
    (project) =>
      !["Kairon: Deep Research Dual-Agent System", "Video Blog App"].includes(
        project.title,
      ),
  ),
  ...recentProjects.map(toDesktopProject),
];

export const experienceHistory = experiences.map((item) => ({
  role: item.role,
  organization: item.company,
  period: item.period,
  bullets: [item.text],
}));

export const skills = {
  Languages: ["Python", "C", "C++", "SQL", "JavaScript / TypeScript", "Bash"],
  "GenAI / LLM": [
    "LLMs",
    "RAG",
    "GraphRAG",
    "LangChain",
    "LangGraph",
    "FAISS",
    "BM25",
    "Neo4j",
    "Ollama",
    "Tavily",
    "Prompt Engineering",
    "Agentic AI",
    "LLM Evaluation",
  ],
  "Data Science / ML": [
    "Pandas",
    "NumPy",
    "scikit-learn",
    "XGBoost",
    "PyTorch",
    "CNNs",
    "RNNs / LSTMs",
    "Transformers",
    "Transfer Learning",
    "Model Evaluation",
  ],
  "Backend / Infrastructure": [
    "FastAPI",
    "Django",
    "REST APIs",
    "PostgreSQL",
    "Docker",
    "Git",
    "AWS (S3, Rekognition)",
    "Linux / WSL",
  ],
  Math: [
    "Probability",
    "Statistics",
    "Linear Algebra",
    "Optimization",
    "Stochastic Processes",
  ],
};

export const achievements = [
  [
    "3× Winner",
    "Hackathons · won three hackathons for developing innovative technology solutions",
  ],
  ["AIR 1489", "JEE Advanced 2023"],
  [
    "AIR 841",
    "KVPY SA 2020 · National Science Fellowship (DST, Government of India)",
  ],
  [
    "Expert · 1607",
    "Codeforces · sisyphus_7 · data structures, graph algorithms, and number theory",
  ],
];

export const experience = {
  role: "Software Engineering Intern",
  organization: "Hiring Bazaar AI",
  period: "Apr 2026 – Jun 2026",
  bullets: [
    "Built an end-to-end resume parsing and hybrid retrieval pipeline, combining BM25 lexical search with dense vector retrieval for automated candidate screening over unstructured resumes.",
    "Owned architecture, implementation, and deployment as the sole engineer, collaborating directly with the founding team to integrate the pipeline into the production hiring workflow.",
  ],
};
