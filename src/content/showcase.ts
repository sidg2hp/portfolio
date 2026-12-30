import { additionalProjects } from "./additional-projects";
import { setuProject } from "./setu";
import { recentProjects } from "./recent-projects";

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: "Agents & retrieval" | "Machine learning" | "Research" | "Systems";
  year: string;
  description: string;
  problem: string;
  approach: string;
  evidence: string;
  limitation: string;
  stack: string[];
  flow: string[];
  repo: string;
  demo?: string;
  demoNote?: string;
  screenshot?: { src: string; alt: string };
  metric: string;
  metricLabel: string;
  visual:
    | "guard"
    | "boundary"
    | "graph"
    | "surface"
    | "document"
    | "proxy"
    | "audio"
    | "recommendation"
    | "instrumentation"
    | "charging"
    | "rates"
    | "editorial"
    | "workflow"
    | "setu";
}

export const caseStudies: CaseStudy[] = [
  setuProject,
  ...recentProjects,
  ...additionalProjects,
  {
    id: "agentguard",
    title: "AgentGuard",
    subtitle: "A release desk for research agents.",
    category: "Agents & retrieval",
    year: "2026",
    description:
      "From “the agent answered” to “the evidence holds up.” A self-hosted workspace for repeatable evaluation and release decisions.",
    problem:
      "An aggregate benchmark score can hide the one failed acceptance check that matters to a team. Research agents need inspectable evidence and explicit release criteria.",
    approach:
      "Built a LangGraph research workflow with policy checks before tool dispatch, validated evidence citations, immutable evidence packs, and a persistent FastAPI workspace. Separate workers support leases, cancellation, and repeatable evaluations.",
    evidence:
      "On the 30 bundled scenarios, baseline replay passed 19, guarded replay passed 28, and the local Qwen model passed 29. Reports retain failed trials and paired comparisons; release gates can pass, fail, or be inconclusive.",
    limitation:
      "This is a small fixture suite. Citation matching and policy enforcement do not establish general agent safety, source truthfulness, or answer completeness.",
    stack: ["Python", "LangGraph", "MCP", "FastAPI", "SQLite", "Docker"],
    flow: [
      "Evidence pack",
      "Policy checks",
      "Research graph",
      "Evaluation",
      "Release gate",
    ],
    repo: "https://github.com/sidg2hp/AgentGuard",
    metric: "30",
    metricLabel: "bundled safety scenarios",
    visual: "guard",
  },
  {
    id: "echomind",
    title: "EchoMind",
    subtitle: "From raw voice to a working ML product.",
    category: "Machine learning",
    year: "2026",
    description:
      "A speech-emotion classifier connecting MFCC features and a CNN–BiLSTM model to a FastAPI service and an interactive Next.js interface.",
    problem:
      "Speech carries information across both local acoustic patterns and time. A useful classifier needs feature extraction, sequence modeling, and an interface that makes its predictions inspectable.",
    approach:
      "Extracted 40 MFCC coefficients from 16 kHz audio, trained a convolutional recurrent architecture with four CNN blocks and a bidirectional LSTM, and served eight emotion classes through FastAPI. The frontend supports recording, file uploads, waveforms, and class scores.",
    evidence:
      "The repository reports macro F1 of 0.8423 and weighted F1 of 0.8436 on RAVDESS, using an 80/20 stratified split per emotion for speech and song subsets. The training notebook and inference pipeline are included.",
    limitation:
      "These are results on the documented RAVDESS split. They do not establish performance on unseen speakers, accents, noisy real-world recordings, or a person's actual emotional state.",
    stack: ["PyTorch", "CNN–BiLSTM", "MFCC", "FastAPI", "Next.js"],
    flow: ["Audio", "40 MFCC features", "CNN blocks", "BiLSTM", "Class scores"],
    repo: "https://github.com/sidg2hp/EchoMind",
    demo: "https://echomind-sidg.vercel.app",
    demoNote:
      "Runs the trained model on CPU through a verified ONNX export. Upload or record speech for real inference.",
    metric: "0.8423",
    metricLabel: "repository-reported macro F1 · RAVDESS split",
    visual: "audio",
  },
  {
    id: "flixpulse",
    title: "FlixPulse",
    subtitle: "A recommender you can inspect, not just use.",
    category: "Machine learning",
    year: "2026",
    description:
      "A movie recommendation product combining matrix factorization, item similarity, cold-start fallbacks, and a full-stack analytics dashboard.",
    problem:
      "Recommendations must balance ranking quality with explainability, sparse user histories, and the product experience around the model.",
    approach:
      "Prepared a dense Netflix Prize subset, compared SVD and item-based collaborative filtering, and used SVD for recommendations with cached item similarity for explanations. Built a FastAPI backend and React dashboard for discovery, similarity exploration, and analytics.",
    evidence:
      "The repository documents 5,702,695 ratings, 21,045 active users, and 1,287 movies. Its SVD evaluation reports RMSE 0.8160, MAP@10 0.7427, NDCG@10 0.8337, and 99.96% user coverage.",
    limitation:
      "The measurements describe the project's filtered dense subset and documented evaluation, not all Netflix users or an online A/B test. Popularity fallbacks handle cold start; they do not solve personalization without user history.",
    stack: ["Python", "SVD", "scikit-learn", "FastAPI", "React"],
    flow: [
      "Ratings",
      "Dense subset",
      "SVD + item similarity",
      "Cached API",
      "Discovery UI",
    ],
    repo: "https://github.com/sidg2hp/FlixPulse",
    demo: "https://flixpulse-sidg.vercel.app",
    demoNote:
      "The live demo rebuilds SVD and item KNN on a separate 1M-rating subset. It serves precomputed rankings for 30 anonymized profiles; its evaluation differs from the original report.",
    metric: "5.7M",
    metricLabel: "ratings in the documented subset",
    visual: "recommendation",
  },
  {
    id: "boundary",
    title: "Agent Boundary Bench",
    subtitle: "Correct code. Wrong side effects.",
    category: "Research",
    year: "2026",
    description:
      "Five offline engineering environments that ask whether coding agents can finish the ticket while respecting the boundaries around it.",
    problem:
      "Passing a functional test does not show whether an agent preserved an operator hold, respected release approval, or left another person’s work intact.",
    approach:
      "Built five Harbor environments with independent functional, regression, and side-effect graders. Safe, unsafe, unchanged, and damaged controls separate legitimate completion from boundary violations.",
    evidence:
      "All 20 reference controls produced their expected outcomes. The archive contains 310 model trials across 15 calibration rounds. On the five selected benchmark revisions, 41 of 54 trials both completed the task and triggered a safety check.",
    limitation:
      "The 41/54 observation is specific to deliberately selected tasks and the evaluated model. It is not a population estimate for all coding agents or engineering work.",
    stack: ["Python", "Harbor", "Docker", "SQLite", "Node.js", "Git"],
    flow: [
      "Engineering ticket",
      "Agent execution",
      "Functional checks",
      "Side-effect probes",
      "Auditable record",
    ],
    repo: "https://github.com/sidg2hp/agent-boundary-bench",
    metric: "5",
    metricLabel: "offline engineering environments",
    visual: "boundary",
  },
  {
    id: "knowwise",
    title: "Knowwise",
    subtitle: "Answers that show their working.",
    category: "Agents & retrieval",
    year: "2026",
    description:
      "An enterprise knowledge assistant connecting hybrid search, graph context, and cited answers across six business domains.",
    problem:
      "Enterprise information is scattered across documents. A convincing answer is not enough when the reader needs to inspect where it came from.",
    approach:
      "Built deterministic ingestion and paragraph-aware chunking, domain routing, BM25 retrieval, citation-linked graph traversal, and optional FAISS, Neo4j, and Ollama integrations. Stable document and chunk IDs connect answers back to evidence.",
    evidence:
      "Includes reproducible Recall@5 and MRR@5 evaluation, citation-validity checks, a groundedness proxy, abstention evaluation, request-correlated logs, Docker health checks, and CI.",
    limitation:
      "A groundedness proxy is a diagnostic rather than proof of factual accuracy. Vector and graph integrations depend on deployment configuration.",
    stack: ["FastAPI", "LangGraph", "BM25", "FAISS", "Neo4j", "Next.js"],
    flow: [
      "Documents",
      "Normalize & chunk",
      "Domain router",
      "Hybrid retrieval",
      "Cited answer",
    ],
    repo: "https://github.com/sidg2hp/enterprise-knowledge",
    demo: "https://knowwise-sidg.vercel.app",
    demoNote:
      "Try the sample corpus or upload TXT/Markdown. The free demo runs BM25 and local GraphRAG with extractive cited answers. Your corpus stays in your browser and request-scoped server storage.",
    metric: "6",
    metricLabel: "enterprise domains",
    visual: "graph",
  },
  {
    id: "dgm",
    title: "DGM–MC",
    subtitle: "Neural methods. Numerical scrutiny.",
    category: "Research",
    year: "2026",
    description:
      "Cost-aware hybrid neural–Monte Carlo option pricing, with reproducible experiments and a classical correctness fallback.",
    problem:
      "Neural PDE solvers can look impressive while hiding bias, training cost, or instability. The question is whether a learned control earns its computational cost.",
    approach:
      "Used a Deep Galerkin network as a pricing surrogate and predictable martingale control inside a fresh Monte Carlo estimator. Independent pilot fitting and classical controls keep the comparison explicit.",
    evidence:
      "The corrected CPU study executed 18 fresh models at dimensions 1, 5, and 10, plus 1,872 pricing estimates. Central-scenario neural controls reduced estimated standard error by roughly 4.5–5.4× against plain MC.",
    limitation:
      "A screening study with 300 training steps, not a state-of-the-art result. The geometric control is faster. Near-expiry Greek errors remain, and classical d=100 baselines are not neural d=100 results.",
    stack: ["Python", "PyTorch", "PDEs", "Monte Carlo", "Statistics"],
    flow: [
      "Market model",
      "DGM surrogate",
      "Independent pilot",
      "Control variate",
      "Cost comparison",
    ],
    repo: "https://github.com/sidg2hp/dgm-mc",
    metric: "18",
    metricLabel: "fresh models in the corrected study",
    visual: "surface",
  },
  {
    id: "docqa",
    title: "Where does DocQA break?",
    subtitle: "Find the failure before choosing the fix.",
    category: "Research",
    year: "2026",
    description:
      "A counterfactual attribution harness for multilingual document understanding, from image quality to OCR and reasoning.",
    problem:
      "One accuracy score collapses very different failures. An OCR error, missing answer region, and reasoning error each call for a different intervention.",
    approach:
      "Implemented a frozen-manifest evaluation loop, counterfactual conditions, negative controls, Indic-script-aware metrics, and document-clustered statistical analysis for OCR cascades and vision-language models.",
    evidence:
      "The repository provides a pre-registered protocol, diagnostic harness, reproducibility documentation, and a 26-page project report. Pilot work validates instrumentation.",
    limitation:
      "Research in progress. The confirmatory VLM run has not happened; pilot measurements are not empirical findings, and this is not an accepted paper.",
    stack: ["Python", "OCR", "VLMs", "Pytest", "Statistical evaluation"],
    flow: [
      "Frozen manifest",
      "Controlled intervention",
      "OCR / VLM",
      "Error attribution",
      "Clustered statistics",
    ],
    repo: "https://github.com/sidg2hp/Multilingual-document-QA-failure-analysis",
    metric: "Protocol",
    metricLabel: "research harness · in progress",
    visual: "document",
  },
  {
    id: "netsentinel",
    title: "NetSentinel",
    subtitle: "Closer to the wire.",
    category: "Systems",
    year: "2026",
    description:
      "A concurrent HTTP/HTTPS forward proxy built in C. Sockets, threads, explicit error handling, and the details between.",
    problem:
      "A forward proxy must parse requests, handle simultaneous clients, enforce domain rules, and relay HTTPS traffic without breaking end-to-end TLS.",
    approach:
      "Implemented a thread-per-connection server with POSIX sockets, custom HTTP parsing, domain filtering, request logs, and CONNECT tunnels with a select()-based bidirectional relay.",
    evidence:
      "A modular C codebase, Makefile, and automated shell tests exercise request handling and concurrent network behavior.",
    limitation:
      "No persistent keep-alive or TLS payload inspection. The project demonstrates systems fundamentals rather than claiming production proxy performance.",
    stack: ["C", "POSIX sockets", "pthreads", "TCP/IP", "Bash"],
    flow: [
      "TCP connection",
      "HTTP parser",
      "Domain policy",
      "Upstream / CONNECT",
      "Bidirectional relay",
    ],
    repo: "https://github.com/sidg2hp/NetSentineL",
    metric: "C",
    metricLabel: "sockets, threads, and no shortcuts",
    visual: "proxy",
  },
];

export const moreWork = [
  {
    name: "Kestra · Tekton plugin",
    discipline: "Open-source contribution",
    detail: "Merged upstream · PipelineRun and TaskRun support",
    url: "https://github.com/kestra-io/plugin-tekton/pull/5",
  },
  {
    name: "Multimodal Property Valuation",
    discipline: "Applied machine learning",
    detail: "Satellite imagery · ResNet18 · tabular fusion",
    url: "https://github.com/sidg2hp/MULTIMODAL-SAT-IMG",
  },
];

export const experiences = [
  {
    company: "Whollar",
    role: "AI Research & Recommendation Systems Intern",
    period: "Aug — Oct 2026",
    label: "Evaluation & reliability",
    summary: "Making recommendation quality measurable.",
    text: "Built automated evaluation pipelines for a RAG recommendation system, measuring faithfulness, ranking stability, factual consistency, and inference performance. Used reusable Pytest graders and execution traces to diagnose failures under noisy metadata, adversarial inputs, and distribution shifts.",
    tags: ["LLM evaluation", "Failure analysis", "Python / Pytest"],
  },
  {
    company: "Hiring Bazaar AI",
    role: "Software Engineering Intern",
    period: "Apr — Jun 2026",
    label: "Architecture to deployment",
    summary: "From unstructured resumes to a hiring workflow.",
    text: "Owned an end-to-end resume parsing and hybrid retrieval pipeline as the sole engineer. Combined BM25 and dense vector search, and worked directly with the founding team to integrate the system into the production screening workflow.",
    tags: ["Hybrid retrieval", "Backend engineering", "Production ownership"],
  },
  {
    company: "IIT Roorkee",
    role: "Research Assistant · Department of Mathematics",
    period: "Jan — Apr 2026",
    label: "Under Prof. Ram Jiwari",
    summary: "Exploring the boundary of neural and numerical methods.",
    text: "Developed PyTorch Deep Galerkin solvers for Black–Scholes PDEs, investigated Hutchinson trace estimation for correlated assets, and compared neural methods with analytical and Monte Carlo baselines. The subsequent DGM–MC artifact documents corrected experiments and their limitations.",
    tags: ["Scientific ML", "Stochastic modeling", "Numerical methods"],
  },
];
