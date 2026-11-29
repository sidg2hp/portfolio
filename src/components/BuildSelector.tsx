import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bot,
  Braces,
  Cpu,
  FlaskConical,
  Github,
  Layers3,
  Sparkles,
} from "lucide-react";
import { caseStudies, type CaseStudy } from "../content/showcase";

const tracks = [
  {
    id: "agentguard",
    label: "AI agents",
    icon: Bot,
    command: "agent.evaluate --with-evidence",
    outcome: "Policy checks. Cited answers. Release decisions.",
    nodes: ["Source", "Retrieve", "Validate", "Evaluate"],
  },
  {
    id: "echomind",
    label: "Machine learning",
    icon: FlaskConical,
    command: "audio.predict --show-class-scores",
    outcome: "Audio features. Sequence modeling. A working interface.",
    nodes: ["Audio", "MFCC", "CNN–BiLSTM", "Inference"],
  },
  {
    id: "netsentinel",
    label: "Systems",
    icon: Cpu,
    command: "proxy.start --concurrent",
    outcome: "Sockets. Threads. A clean path from client to upstream.",
    nodes: ["Client", "Parse", "Policy", "Upstream"],
  },
  {
    id: "knowwise",
    label: "Development",
    icon: Braces,
    command: "product.build --end-to-end",
    outcome: "From ingestion and APIs to a usable interface.",
    nodes: ["Ingest", "API", "Retrieve", "Interface"],
  },
];
export function BuildSelector({
  onSelect,
}: {
  onSelect: (p: CaseStudy) => void;
}) {
  const [active, setActive] = useState(0);
  const track = tracks[active];
  const project = caseStudies.find((p) => p.id === track.id)!;
  return (
    <div className="r-build-selector">
      <div className="r-selector-sticker">
        <Sparkles size={15} /> ACTUALLY BUILT IT.
      </div>
      <div className="r-selector-chrome">
        <span>
          <i />
          <i />
          <i />
        </span>
        <span>sid@workbench: ~/builds</span>
        <Layers3 size={15} />
      </div>
      <div
        className="r-track-tabs"
        role="group"
        aria-label="Explore a discipline"
      >
        {tracks.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              <Icon size={16} />
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="r-selector-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={track.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <p className="r-command-line">
              <span>$</span> {track.command}
              <i className="r-caret" />
            </p>
            <div
              className={`r-node-diagram r-node-diagram-${active}`}
              aria-label={`Architecture: ${track.nodes.join(", ")}`}
            >
              {track.nodes.map((node, index) => (
                <div key={node}>
                  <motion.span
                    initial={{ scale: 0.7 }}
                    animate={{ scale: 1 }}
                    transition={{
                      delay: index * 0.07,
                      type: "spring",
                      stiffness: 200,
                    }}
                  >
                    {project.id === "agentguard" ? (
                      <Github size={20} />
                    ) : project.id === "echomind" ? (
                      <div className="r-audio-poster">
                        <div>
                          {Array.from({ length: 26 }, (_, i) => (
                            <i
                              key={i}
                              style={{
                                height: `${18 + Math.abs(Math.sin(i * 1.7)) * 65}px`,
                                animationDelay: `${i * 0.05}s`,
                              }}
                            />
                          ))}
                        </div>
                        <strong>VOICE → FEATURES → MODEL</strong>
                        <span>CNN × BiLSTM / 8 emotion classes</span>
                      </div>
                    ) : project.id === "knowwise" ? (
                      <Cpu size={20} />
                    ) : index === 2 ? (
                      <Layers3 size={20} />
                    ) : (
                      <Sparkles size={20} />
                    )}
                  </motion.span>
                  <b>{node}</b>
                </div>
              ))}
            </div>
            <div className="r-build-result">
              <span>REPOSITORY SPOTLIGHT</span>
              <h3>{project.title}</h3>
              <p>{track.outcome}</p>
              <div>
                <span>{project.stack.slice(0, 3).join(" · ")}</span>
                <button onClick={() => onSelect(project)}>
                  Inspect build +
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="r-selector-footer">
        <span>Pick a discipline. Inspect the actual work.</span>
        <kbd>CLICK TO EXPLORE</kbd>
      </div>
    </div>
  );
}
export function FeaturedBuilds({
  onSelect,
}: {
  onSelect: (p: CaseStudy) => void;
}) {
  const selected = ["agentguard", "echomind", "knowwise", "netsentinel"].map(
    (id) => caseStudies.find((p) => p.id === id)!,
  );
  return (
    <section
      className="r-selected"
      id="work"
      aria-labelledby="selected-heading"
    >
      <div className="s-wrap">
        <div className="r-section-title">
          <div>
            <span className="s-eyebrow">The first things I'd show you</span>
            <h2 id="selected-heading">
              Selected builds
              <span className="r-title-star" aria-hidden="true">
                ✳
              </span>
            </h2>
          </div>
          <p>
            A little AI. A lot of engineering.
            <br />
            Four entry points into how I work.
          </p>
        </div>
        <div className="r-featured-grid">
          {selected.map((project, index) => (
            <motion.article
              key={project.id}
              className={`r-featured-card r-featured-${project.id}`}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <div className="r-card-top">
                <span>
                  {
                    [
                      "AGENT ENGINEERING",
                      "MACHINE LEARNING",
                      "FULL-STACK + RETRIEVAL",
                      "LOW-LEVEL SYSTEMS",
                    ][index]
                  }
                </span>
                <span>{project.year}</span>
              </div>
              <div className="r-featured-art" aria-hidden="true">
                {project.id === "agentguard" ? (
                  <>
                    <div className="r-pixel-robot">
                      <i />
                      <i />
                      <b />
                    </div>
                    <span className="r-art-tag">EVIDENCE CHECKED.</span>
                  </>
                ) : project.id === "echomind" ? (
                  <div className="r-audio-poster">
                    <div>
                      {Array.from({ length: 26 }, (_, i) => (
                        <i
                          key={i}
                          style={{
                            height: `${18 + Math.abs(Math.sin(i * 1.7)) * 65}px`,
                            animationDelay: `${i * 0.05}s`,
                          }}
                        />
                      ))}
                    </div>
                    <strong>VOICE → FEATURES → MODEL</strong>
                    <span>CNN × BiLSTM / 8 emotion classes</span>
                  </div>
                ) : project.id === "knowwise" ? (
                  <>
                    <div className="r-layer r-layer-a">API</div>
                    <div className="r-layer r-layer-b">RETRIEVAL</div>
                    <div className="r-layer r-layer-c">KNOWLEDGE</div>
                  </>
                ) : (
                  <>
                    <div className="r-code-poster">
                      <span>#include &lt;pthread.h&gt;</span>
                      <strong>CONNECT</strong>
                      <span>client ⇄ proxy ⇄ upstream</span>
                    </div>
                  </>
                )}
              </div>
              <div className="r-featured-copy">
                <h3>{project.title}</h3>
                <p>{project.subtitle}</p>
                <span className="r-featured-stack">
                  {project.stack.slice(0, 3).join(" / ")}
                </span>
                <button onClick={() => onSelect(project)}>
                  Open case study <span>+</span>
                </button>
                {project.demo && <a className="s-button" href={project.demo} target="_blank" rel="noreferrer">Try live demo ↗</a>}
              </div>
            </motion.article>
          ))}
        </div>
        <div className="r-selected-foot">
          <span>Code, context, and what the evidence actually supports.</span>
          <a href="#archive">Explore the full project archive +</a>
        </div>
      </div>
    </section>
  );
}

export function FieldNotes() {
  return (
    <section className="r-notes s-section">
      <div className="s-wrap">
        <div className="r-section-title">
          <div>
            <span className="s-eyebrow">Notes from the messy middle</span>
            <h2>
              Things building
              <br />
              has taught me.
            </h2>
          </div>
          <span className="r-handwritten">
            the interesting bits
            <br />
            are rarely in the happy path.
          </span>
        </div>
        <div className="r-notes-grid">
          {[
            [
              "A passing test can miss the point.",
              "Agent Boundary Bench",
              "Functional correctness and side effects deserve separate graders. An implementation can pass its tests while crossing a release approval or changing an operator hold.",
              "https://github.com/sidg2hp/agent-boundary-bench",
            ],
            [
              "A better model has to earn its cost.",
              "DGM–MC",
              "Neural controls can reduce standard error and still lose to a cheaper classical control. The corrected study made cost, bias, and baselines part of the story.",
              "https://github.com/sidg2hp/dgm-mc",
            ],
            [
              "Find the failure before buying the fix.",
              "Multilingual document QA",
              "An OCR problem and a reasoning problem can produce the same wrong answer. Counterfactual interventions help decide which part of the pipeline to investigate.",
              "https://github.com/sidg2hp/Multilingual-document-QA-failure-analysis",
            ],
          ].map(([title, source, text, url]) => (
            <article key={source}>
              <span>{source}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <a href={url} target="_blank" rel="noreferrer">
                Inspect the project +
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
