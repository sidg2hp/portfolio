import { useEffect, useMemo, useState } from "react";
import {
  FlaskConical,
  Pause,
  Play,
  RotateCcw,
  Search,
  StepForward,
} from "lucide-react";
import { caseStudies, type CaseStudy } from "../content/showcase";
import { optimizationTrajectory, rankBM25 } from "../lib/experiments";
import "../engineering-lab.css";

export function EngineeringLab({
  onSelect,
  compact = false,
}: {
  onSelect?: (project: CaseStudy) => void;
  compact?: boolean;
}) {
  const [tab, setTab] = useState<"retrieval" | "optimization">("retrieval");
  const [query, setQuery] = useState("evaluation policy");
  const [rate, setRate] = useState(0.18);
  const [iteration, setIteration] = useState(0);
  const [running, setRunning] = useState(false);
  const trajectory = useMemo(() => optimizationTrajectory(rate), [rate]);
  const point = trajectory[iteration];
  const hits = useMemo(
    () =>
      rankBM25(
        query,
        caseStudies.map((project) => ({
          id: project.id,
          text: [
            project.title,
            project.description,
            project.approach,
            project.evidence,
            ...project.stack,
          ].join(" "),
        })),
      ),
    [query],
  );
  useEffect(() => {
    if (!running) return;
    if (iteration >= 24) {
      setRunning(false);
      return;
    }
    const timer = setTimeout(
      () => setIteration((value) => Math.min(value + 1, 24)),
      150,
    );
    return () => clearTimeout(timer);
  }, [running, iteration]);
  const updateRate = (value: number) => {
    setRunning(false);
    setIteration(0);
    setRate(value);
  };
  const reset = () => {
    setRunning(false);
    setIteration(0);
  };
  const status =
    iteration === 0
      ? "Ready to train"
      : point.loss > trajectory[0].loss
        ? "Diverging"
        : point.loss < 0.001
          ? "Converged"
          : rate > 0.25
            ? "Oscillating toward the minimum"
            : "Descending";
  const line = trajectory
    .slice(0, iteration + 1)
    .map((p) => `${220 + p.x * 55},${145 - p.y * 55}`)
    .join(" ");
  const format = (value: number) =>
    Math.abs(value) > 1000 || (Math.abs(value) < 0.001 && value !== 0)
      ? value.toExponential(2)
      : value.toFixed(3);
  return (
    <section
      className={`engineering-lab ${compact ? "lab-compact" : ""}`}
      aria-label="Interactive engineering lab"
    >
      {!compact && (
        <div className="lab-intro">
          <span className="s-eyebrow">
            Less decoration. More experimentation.
          </span>
          <h2>
            Don't just scroll.
            <br />
            <em>Try the engineering.</em>
          </h2>
          <p>
            Real local calculations. Inspectable inputs. Change something and
            see what actually happens.
          </p>
        </div>
      )}
      <div className="lab-workbench">
        <div className="lab-chrome">
          <span>
            <FlaskConical size={16} /> INTERACTIVE WORKBENCH
          </span>
          <span>RUNS IN YOUR BROWSER</span>
        </div>
        <div
          className="lab-tabs"
          role="group"
          aria-label="Choose an engineering experiment"
        >
          <button
            aria-pressed={tab === "retrieval"}
            onClick={() => {
              setTab("retrieval");
              setRunning(false);
            }}
          >
            Retrieval debugger
          </button>
          <button
            aria-pressed={tab === "optimization"}
            onClick={() => setTab("optimization")}
          >
            Gradient descent lab
          </button>
        </div>
        {tab === "retrieval" ? (
          <div className="lab-retrieval">
            <div className="lab-explanation">
              <h3>Search my actual project notes.</h3>
              <p>
                This is a working BM25 retriever over the case studies below.
                Look for a capability, inspect the ranking, then open the
                evidence.
              </p>
            </div>
            <label className="lab-search">
              <Search size={19} />
              <input
                aria-label="Search project evidence"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try PyTorch, retrieval, or POSIX…"
              />
            </label>
            <div className="lab-presets">
              <span>Try:</span>
              {[
                "policy evaluation",
                "PyTorch Monte Carlo",
                "POSIX threads",
              ].map((preset) => (
                <button key={preset} onClick={() => setQuery(preset)}>
                  {preset}
                </button>
              ))}
            </div>
            <div className="lab-results" aria-live="polite">
              <p>
                {hits.length
                  ? `${hits.length} matching projects · showing the top ${Math.min(hits.length, 3)}`
                  : query.trim()
                    ? "No lexical matches. Try a stack or capability from the projects."
                    : "Type a query to rank the project notes."}
              </p>
              {hits.slice(0, 3).map((hit) => {
                const project = caseStudies.find((p) => p.id === hit.id)!;
                return (
                  <article key={hit.id}>
                    <div>
                      <h4>{project.title}</h4>
                      <span>BM25 {hit.score.toFixed(2)}</span>
                    </div>
                    <p>{project.description}</p>
                    <div className="lab-result-bottom">
                      <span>Matched: {hit.terms.join(", ")}</span>
                      {onSelect ? (
                        <button onClick={() => onSelect(project)}>
                          Inspect evidence +
                        </button>
                      ) : (
                        <a href={project.repo} target="_blank" rel="noreferrer">
                          Inspect repository +
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
            <details className="lab-method">
              <summary>What is this ranking doing?</summary>
              <p>
                BM25 rewards exact query-term matches, adjusts for document
                length, and gives rare words more weight (k₁ = 1.2, b = 0.75).
                The corpus is the {caseStudies.length} project case studies.
                Scores are relative ranking signals, not probabilities or
                semantic understanding. No LLM is involved.
              </p>
            </details>
          </div>
        ) : (
          <div className="lab-optimization">
            <div className="lab-explanation">
              <h3>Why a bigger step can be a worse idea.</h3>
              <p>
                Train two parameters on a real loss function. Change the
                learning rate, step through the optimizer, and watch convergence
                turn into instability.
              </p>
            </div>
            <div className="lab-optimizer-grid">
              <div className="lab-plot">
                <svg
                  viewBox="0 0 440 290"
                  role="img"
                  aria-label={`Gradient descent contour plot. Step ${iteration}, loss ${format(point.loss)}. ${status}.`}
                >
                  <defs>
                    <clipPath
                      id={compact ? "desktop-loss-clip" : "portfolio-loss-clip"}
                    >
                      <rect x="0" y="0" width="440" height="290" />
                    </clipPath>
                  </defs>
                  <g className="lab-contours">
                    {[0.45, 0.85, 1.3, 1.8, 2.4, 3.1, 3.9].map((radius) => (
                      <ellipse
                        key={radius}
                        cx="220"
                        cy="145"
                        rx={radius * 55}
                        ry={radius * 27.5}
                      />
                    ))}
                    <path d="M 0 145 H 440 M 220 0 V 290" />
                  </g>
                  <g
                    clipPath={`url(#${compact ? "desktop-loss-clip" : "portfolio-loss-clip"})`}
                  >
                    <polyline
                      points={line}
                      fill="none"
                      className="lab-trajectory"
                    />
                    {trajectory.slice(0, iteration + 1).map((p, i) => (
                      <circle
                        key={i}
                        cx={220 + p.x * 55}
                        cy={145 - p.y * 55}
                        r={i === iteration ? 6 : 2.5}
                        className={
                          i === iteration
                            ? "lab-current-point"
                            : "lab-past-point"
                        }
                      />
                    ))}
                  </g>
                  <text x="232" y="164" className="lab-axis-label">
                    minimum
                  </text>
                  <text x="15" y="24" className="lab-axis-label">
                    L(x,y) = ½x² + 2y²
                  </text>
                </svg>
                <span>
                  Contours show equal loss. The path is computed from your
                  settings.
                </span>
              </div>
              <div className="lab-optimizer-controls">
                <label htmlFor={compact ? "desktop-rate" : "portfolio-rate"}>
                  Learning rate <strong>{rate.toFixed(2)}</strong>
                </label>
                <input
                  id={compact ? "desktop-rate" : "portfolio-rate"}
                  type="range"
                  min="0.02"
                  max="0.70"
                  step="0.01"
                  value={rate}
                  onChange={(event) => updateRate(Number(event.target.value))}
                />
                <div className="lab-rate-presets">
                  <button onClick={() => updateRate(0.18)}>Steady</button>
                  <button onClick={() => updateRate(0.48)}>Overshoot</button>
                  <button onClick={() => updateRate(0.65)}>Too far</button>
                </div>
                <dl>
                  <div>
                    <dt>Iteration</dt>
                    <dd>{iteration} / 24</dd>
                  </div>
                  <div>
                    <dt>Loss</dt>
                    <dd>{format(point.loss)}</dd>
                  </div>
                  <div>
                    <dt>Parameters</dt>
                    <dd>
                      {format(point.x)}, {format(point.y)}
                    </dd>
                  </div>
                </dl>
                <p
                  className={
                    status === "Diverging"
                      ? "lab-status is-diverging"
                      : "lab-status"
                  }
                  role="status"
                >
                  {status}
                  {Math.abs(point.x) > 4 || Math.abs(point.y) > 2.6
                    ? " · trajectory is outside the plot"
                    : ""}
                </p>
                <div className="lab-run-controls">
                  <button
                    disabled={iteration >= 24 && !running}
                    onClick={() => {
                      if (
                        window.matchMedia("(prefers-reduced-motion: reduce)")
                          .matches
                      ) {
                        setIteration(24);
                        setRunning(false);
                      } else setRunning(!running);
                    }}
                  >
                    {running ? <Pause size={14} /> : <Play size={14} />}{" "}
                    {running ? "Pause" : "Run"}
                  </button>
                  <button
                    disabled={running || iteration >= 24}
                    onClick={() =>
                      setIteration((value) => Math.min(value + 1, 24))
                    }
                  >
                    <StepForward size={14} /> Step
                  </button>
                  <button onClick={reset} aria-label="Reset optimizer">
                    <RotateCcw size={15} />
                  </button>
                </div>
              </div>
            </div>
            <details className="lab-method">
              <summary>The math that makes it work</summary>
              <p>
                For L(x,y) = ½x² + 2y², the gradient is (x, 4y). Each update is
                x ← x − ηx and y ← y − 4ηy. Convergence requires 0 &lt; η &lt;
                0.5; above that, the y direction diverges. Starting parameters
                are (2.4, 1.65). This tiny model demonstrates a real
                optimization mechanism, not a trained neural network.
              </p>
            </details>
          </div>
        )}
      </div>
    </section>
  );
}
