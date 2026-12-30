import type { CaseStudy } from "./showcase";

export const setuCompression = {
  768: { bytes: 3072, recall: "72.3%" },
  128: { bytes: 512, recall: "68.8%" },
} as const;

export const setuProject: CaseStudy = {
  id: "setu",
  title: "Setu · सेतु",
  subtitle: "Search across scripts. Measure what survives compression.",
  category: "Agents & retrieval",
  year: "2026",
  description:
    "A Hindi–English retrieval workbench studying script robustness, compact embeddings and where retrieval fails, with an inspectable search UI and recorded experiments.",
  problem:
    "An embedding that retrieves native Hindi well may fail on Romanised queries. Compressing vectors can change that tradeoff, and a synthetic test ceiling can hide whether adaptation actually helps.",
  approach:
    "Built BM25, dense and hybrid retrieval with versioned PostgreSQL/pgvector indexes, pinned Nandi and E5 encoders, Matryoshka dimension studies, a train-only LoRA experiment, and a Failure Explorer with frozen diagnostic questions.",
  evidence:
    "On 100 MIRACL Hindi development queries against a 3,342-passage qrels-derived pool, Nandi-128 used 83.3% fewer raw vector bytes than 768d, with native Recall@5 changing by −3.52 percentage points. The paired 95% interval spans roughly −8.07 to +0.73 points. Forty LoRA steps reached the synthetic final-test ceiling shared by all methods.",
  limitation:
    "These are candidate-pool scores, not official full-corpus MIRACL results. ITRANS is mechanical Romanisation, not natural Hinglish. The synthetic collection and casual-style diagnostic questions are AI-authored and await human review; the results do not establish equivalence or a general adaptation benefit.",
  stack: [
    "Python",
    "FastAPI",
    "PostgreSQL / pgvector",
    "Nandi / E5",
    "LoRA",
    "React",
  ],
  flow: [
    "Versioned passages",
    "BM25 / dense / hybrid",
    "Source inspection",
    "Compression study",
    "Failure Explorer",
  ],
  repo: "https://github.com/sidg2hp/setu-retrieval",
  demo: "https://setu-sidg.vercel.app",
  demoNote:
    "Free hosted version: real Unicode BM25 over 160 fictional passages, recorded evaluations and Failure Explorer. Dense inference and PostgreSQL require the full CPU deployment and are disabled here.",
  metric: "83.3%",
  metricLabel:
    "fewer raw vector bytes · 128d vs 768d, not model-weight savings",
  visual: "setu",
};
