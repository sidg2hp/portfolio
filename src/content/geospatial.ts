import type { CaseStudy } from "./showcase";

export const geoShiftProject: CaseStudy = {
  id: "geoshift",
  title: "GeoShift",
  subtitle: "When does satellite imagery help in a new geography?",
  category: "Research",
  year: "2026",
  description: "A research protocol for testing when satellite imagery improves a strong tabular property-price predictor in unseen cities.",
  problem: "Imagery can add information in one market and be redundant or misleading in another. Random splits can miss these failures.",
  approach: "The protocol proposes place- and time-aware holdouts, a strong tabular baseline, and a model that chooses when to add satellite features. It also proposes crop yield as a separate transfer test.",
  evidence: "The public repository contains the research protocol, experiment specification, and decision log.",
  limitation: "Planning stage. Data sources are candidates, and experiments and results are pending.",
  stack: ["Geospatial ML", "Geographic holdouts", "Satellite imagery", "Tabular baselines"],
  flow: ["Tabular baseline", "Optional imagery", "Select a predictor", "Evaluate on held-out cities"],
  repo: "https://github.com/sidg2hp/geoshift-research",
  metric: "Protocol",
  metricLabel: "Research design in review",
  visual: "workflow",
};

export const multimodalProject: CaseStudy = {
  id: "multimodal-property-valuation",
  title: "Multimodal Property Valuation",
  subtitle: "Do satellite images improve a housing-price model?",
  category: "Machine learning",
  year: "2026",
  description: "A housing-price experiment comparing tabular features, ResNet18 satellite embeddings, and a model that combines both.",
  problem: "Satellite imagery captures neighborhood context. A comparison against a strong tabular baseline shows how much predictive value that context adds on the tested split.",
  approach: "Use XGBoost for property attributes and ResNet18 for satellite images. A Ridge meta-learner combines the two predictions.",
  evidence: "The README reports validation R² of about 0.910 for stacking, 0.897 for XGBoost on tabular data, and 0.552 for the image-only model.",
  limitation: "These results describe the tested split. Geographic transfer and the effects of image capture dates need separate evaluation.",
  stack: ["Python", "PyTorch", "ResNet18", "XGBoost", "Ridge regression", "Satellite imagery"],
  flow: ["Property attributes", "ResNet18 embeddings", "Compare models", "Evaluate held-out prices"],
  repo: "https://github.com/sidg2hp/MULTIMODAL-SAT-IMG",
  metric: "≈0.910",
  metricLabel: "README-reported validation R² for stacking",
  visual: "workflow",
};
