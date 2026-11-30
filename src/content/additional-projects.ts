import type { CaseStudy } from "./showcase";

export const additionalProjects: CaseStudy[] = [
  {
    id: "instrumentation",
    title: "Local LLM Instrumentation",
    subtitle: "Look inside the forward pass.",
    category: "Systems",
    year: "2026",
    description:
      "A C++ transformer diagnostic prototype with topology, packet streams, tensor metrics and numerical flags. Now paired with LayerScope, a browser trace inspector.",
    problem:
      "A model response hides the execution that produced it. Layer-level telemetry makes latency, tensor shapes and numerical behavior easier to inspect.",
    approach:
      "Built an FTXUI terminal workspace around bounded packet and anomaly buffers. The browser companion adds replay scrubbing, layer filters, JSON trace import/export and inspectable packet details.",
    evidence:
      "The native application includes a mock telemetry generator, five diagnostic panes and a proposed llama.cpp hook. The web replay validates imported packet structure and computes latency aggregates and anomaly counts.",
    limitation:
      "The native llama.cpp callback is a stub. The hosted fixture is explicitly synthetic; no live model or real attention weights are connected. Imported trace provenance is not verified.",
    stack: ["C++", "FTXUI", "CMake", "Telemetry", "JavaScript"],
    flow: [
      "Packet trace",
      "Schema validation",
      "Layer filters",
      "Replay timeline",
      "Numerical flags",
    ],
    repo: "https://github.com/sidg2hp/Local-LLM-platform",
    demo: "https://layerscope-sidg.vercel.app",
    demoNote:
      "Synthetic replay or user-imported JSON telemetry. No live LLM is connected.",
    metric: "Replay",
    metricLabel: "inspect packets, layers and numerical flags",
    visual: "instrumentation",
  },
  {
    id: "dynamic-ev",
    title: "Dynamic EV Tariff Optimization",
    subtitle: "A better rhythm for the charging network.",
    category: "Machine learning",
    year: "2026",
    description:
      "Demand prediction and threshold-based EV charging tariffs, with notebook evaluation and a hands-on Gridshift pricing sandbox.",
    problem:
      "Static charging prices leave peak demand and network congestion disconnected from price. A pricing policy needs measurable demand assumptions and a clear baseline.",
    approach:
      "The notebook pipeline prepares ACN and UrbanEV data, predicts demand with XGBoost, applies utilization-triggered tariffs and monitors simulated price response. Gridshift lets visitors vary markups, discounts and assumed elasticity.",
    evidence:
      "Committed output CSVs report charging-load R² of 0.8886, utilization R² of 0.8182, simulated revenue gain of 8.00% and surge response of −9.618%.",
    limitation:
      "Offline simulation results are not live charger outcomes. The free browser sandbox uses an illustrative 24-hour profile and a linear elasticity assumption, rather than serving XGBoost predictions.",
    stack: ["Python", "XGBoost", "Pandas", "ACN", "UrbanEV"],
    flow: [
      "Charging sessions",
      "Demand prediction",
      "Tariff policy",
      "Assumed response",
      "Revenue comparison",
    ],
    repo: "https://github.com/sidg2hp/Dynamic-EV-Tariff-Optimization",
    demo: "https://gridshift-sidg.vercel.app",
    demoNote:
      "Interactive tariff simulation with adjustable assumptions. Original notebook metrics are shown separately.",
    metric: "0.8886",
    metricLabel: "repository-reported charging-load R²",
    visual: "charging",
  },
  {
    id: "stochastic-rates",
    title: "Stochastic Interest Rate Modelling",
    subtitle: "From a short rate to a term structure.",
    category: "Research",
    year: "2026",
    description:
      "CIR calibration, Kalman filtering and two-factor yield-curve reconstruction, with an interactive analytical rate observatory.",
    problem:
      "A single short rate does not automatically capture the level and slope of a full yield curve. Calibration methods and reconstruction assumptions need explicit comparison.",
    approach:
      "Compared OLS, maximum likelihood and latent Kalman calibration, then extended to two CIR factors. The browser observatory computes analytical single-factor bond yields and seeded full-truncation Euler paths as parameters change.",
    evidence:
      "The repository documents out-of-sample reconstruction from 3-month yields and reports R² of 0.9431 for its two-factor model. The notebook and diagnostic plots are available for inspection.",
    limitation:
      "The reported result belongs to the notebook dataset and evaluation. The browser uses illustrative parameters; it does not rerun historical calibration or the two-factor study and is not a market forecast.",
    stack: ["Python", "CIR", "Kalman filters", "MLE", "Stochastic processes"],
    flow: [
      "Historical yields",
      "Calibration",
      "Latent short rate",
      "Bond pricing",
      "Curve reconstruction",
    ],
    repo: "https://github.com/sidg2hp/stochastic-interest-modelling",
    demo: "https://term-structure-sidg.vercel.app",
    demoNote:
      "Analytical CIR yields, seeded rate scenarios and Feller diagnostics. User-controlled illustrative parameters.",
    metric: "0.9431",
    metricLabel: "repository-reported two-factor out-of-sample R²",
    visual: "rates",
  },
  {
    id: "vid2article",
    title: "Vid2Article",
    subtitle: "Let the idea travel beyond the video.",
    category: "Agents & retrieval",
    year: "2026",
    description:
      "A Django video-to-article pipeline with audio extraction, transcription and local generation, plus a free source-linked transcript studio.",
    problem:
      "Useful ideas get buried in long videos. Turning them into readable material should preserve access to the words they came from.",
    approach:
      "The original backend connects yt-dlp, FFmpeg, AssemblyAI and local Ollama, with accounts and saved articles. The free studio ranks transcript sentences, restores source order and exports an inspectable Markdown draft.",
    evidence:
      "The repository includes Django views, authentication and article persistence. The browser companion runs without an account and keeps exact excerpt-to-paragraph references for pasted transcripts.",
    limitation:
      "The hosted studio performs deterministic extractive drafting. It does not run an LLM or transcribe YouTube URLs; the original video pipeline requires a separate Ollama service, FFmpeg and transcription credentials.",
    stack: ["Django", "AssemblyAI", "Ollama", "FFmpeg", "yt-dlp"],
    flow: [
      "Source media",
      "Audio extraction",
      "Transcription",
      "Article generation",
      "Saved articles",
    ],
    repo: "https://github.com/sidg2hp/Vid2Article",
    demo: "https://vid2article-sidg.vercel.app",
    demoNote:
      "Paste a transcript, build an extractive draft, inspect source paragraphs and export Markdown. No hosted video transcription.",
    metric: "Source-linked",
    metricLabel: "inspectable transcript excerpts",
    visual: "editorial",
  },
];
