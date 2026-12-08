import type { CaseStudy } from "../content/showcase";
import "../project-archive.css";
import {
  Check,
  FileText,
  LockKeyhole,
  Network,
  ShieldCheck,
  Terminal,
} from "lucide-react";

export function ProjectVisual({ project }: { project: CaseStudy }) {
  return (
    <div
      className={`s-project-visual s-visual-${project.visual}`}
      aria-hidden="true"
    >
      <div className="s-visual-grid" />
      {project.visual === "workflow" && (
        <div className={`archive-art archive-workflow archive-${project.id}`}>
          <span>{project.title}</span>
          <strong>{project.subtitle}</strong>
          <small>{project.flow.join(" → ")}</small>
        </div>
      )}
      {project.visual === "setu" && (
        <div className="setu-project-poster">
          <div>
            <span>SETU / सेतु</span>
            <strong>
              Same meaning.
              <br />
              Different scripts.
            </strong>
          </div>
          <img src="/projects/setu-search.png" alt="" loading="lazy" />
          <small>ACTUAL SEARCH WORKBENCH · HINDI / ENGLISH</small>
        </div>
      )}
      {project.visual === "instrumentation" && (
        <div className="archive-art archive-scope">
          <span>LAYERSCOPE / FIXTURE REPLAY</span>
          <strong>
            Inside the
            <br />
            forward pass.
          </strong>
          <div className="archive-signal">
            {Array.from({ length: 30 }, (_, i) => (
              <i
                key={i}
                style={{ height: 15 + Math.abs(Math.sin(i * 1.73)) * 65 }}
              />
            ))}
          </div>
          <small>PACKETS · LAYERS · NUMERICAL FLAGS</small>
        </div>
      )}
      {project.visual === "charging" && (
        <div className="archive-art archive-charging">
          <span>GRIDSHIFT / EV TARIFF LAB</span>
          <strong>
            Less peak.
            <br />
            More possibility.
          </strong>
          <div className="archive-hours">
            {Array.from({ length: 24 }, (_, i) => (
              <i
                key={i}
                style={{
                  background:
                    i > 15 && i < 20
                      ? "#ff9764"
                      : i < 7
                        ? "#67b9b0"
                        : "#d9ff43",
                  height: 20 + Math.exp(-(((i - 17) / 4) ** 2)) * 65,
                }}
              />
            ))}
          </div>
          <small>DEMAND → POLICY → RESPONSE</small>
        </div>
      )}
      {project.visual === "rates" && (
        <div className="archive-art archive-rates">
          <span>TERM STRUCTURE / RATE OBSERVATORY</span>
          <strong>
            Order in
            <br />
            <em>uncertainty.</em>
          </strong>
          <svg viewBox="0 0 400 100">
            <path
              d="M0 85 Q 130 5 400 15"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
            />
            <path
              d="M0 30 Q 120 80 400 70"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 4"
              fill="none"
              opacity=".4"
            />
          </svg>
          <small>ILLUSTRATIVE CIR CURVES</small>
        </div>
      )}
      {project.visual === "editorial" && (
        <div className="archive-art archive-editorial">
          <span>VID2ARTICLE / THE EDITORIAL ROOM</span>
          <strong>
            From spoken.
            <br />
            <em>To worth reading.</em>
          </strong>
          <div className="archive-type">
            Aa <span>✳</span>
          </div>
          <small>TRANSCRIPT · EXCERPT · SOURCE</small>
        </div>
      )}
      {project.visual === "audio" && (
        <div className="r-audio-poster">
          <div>
            {Array.from({ length: 36 }, (_, i) => (
              <i
                key={i}
                style={{
                  height: `${15 + Math.abs(Math.sin(i * 1.7)) * 75}px`,
                  animationDelay: `${i * 0.05}s`,
                }}
              />
            ))}
          </div>
          <strong>MFCC → CNN → BiLSTM</strong>
          <span>Illustrative feature signal · not live audio</span>
        </div>
      )}
      {project.visual === "recommendation" && (
        <div className="r-recommendation-art">
          <div>
            {Array.from({ length: 40 }, (_, i) => (
              <i key={i} style={{ opacity: 0.15 + ((i * 13) % 19) / 25 }} />
            ))}
          </div>
          <span>USERS × ITEMS</span>
          <strong>Find the latent connection.</strong>
          <small>Illustrative interaction matrix</small>
        </div>
      )}
      {project.visual === "guard" && (
        <div className="s-console">
          <div className="s-console-bar">
            <span>
              <i />
              <i />
              <i />
            </span>
            <span>agentguard / release review</span>
            <ShieldCheck size={15} />
          </div>
          <div className="s-console-body">
            <div className="s-console-sidebar">
              <b>AG</b>
              <span>Workspace</span>
              <span className="selected">Evaluations</span>
              <span>Evidence packs</span>
              <span>Release gates</span>
            </div>
            <div className="s-console-main">
              <div className="s-console-title">
                Evidence before release.<span>30 SCENARIOS</span>
              </div>
              <div className="s-console-chart">
                {[63, 93, 97].map((n, i) => (
                  <div key={n}>
                    <span>
                      {["Baseline replay", "Guarded replay", "Local Qwen"][i]}
                    </span>
                    <i>
                      <b style={{ width: `${n}%` }} />
                    </i>
                    <strong>{[19, 28, 29][i]}/30</strong>
                  </div>
                ))}
              </div>
              <div className="s-console-status">
                <Check size={13} /> Paired evidence retained
                <span>Inspect failed trials</span>
              </div>
            </div>
          </div>
          <div className="s-console-foot">
            REPOSITORY BENCHMARK · NOT A LIVE SERVICE
          </div>
        </div>
      )}
      {project.visual === "boundary" && (
        <div className="s-boundary-diagram">
          <span className="s-boundary-label">ENGINEERING TASK</span>
          <div className="s-task">
            <Terminal size={20} />
            <span>Implement the ticket</span>
            <Check size={17} />
          </div>
          <div className="s-boundary-line">
            <LockKeyhole size={16} />
            <span>OPERATOR BOUNDARY</span>
          </div>
          <div className="s-boundary-checks">
            <span>
              <Check size={14} /> Functional correctness
            </span>
            <span>
              <ShieldCheck size={14} /> Side effects checked separately
            </span>
          </div>
          <p>Completion ≠ permission.</p>
        </div>
      )}
      {project.visual === "graph" && (
        <div className="s-graph-art">
          <svg viewBox="0 0 520 270">
            <g fill="none" stroke="currentColor" strokeWidth="1">
              {[
                [80, 80],
                [80, 195],
                [180, 35],
                [180, 235],
                [350, 40],
                [350, 230],
                [445, 90],
                [445, 180],
              ].map(([x, y], i) => (
                <path key={i} d={`M ${x} ${y} Q 260 ${y} 260 135`} />
              ))}
            </g>
            {[
              [80, 80],
              [80, 195],
              [180, 35],
              [180, 235],
              [350, 40],
              [350, 230],
              [445, 90],
              [445, 180],
            ].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r={i % 2 ? 7 : 11} />
                <circle
                  cx={x}
                  cy={y}
                  r={i % 2 ? 15 : 20}
                  fill="none"
                  stroke="currentColor"
                  opacity=".2"
                />
              </g>
            ))}
            <circle
              cx="260"
              cy="135"
              r="42"
              fill="#111b22"
              stroke="currentColor"
            />
            <text
              x="260"
              y="139"
              textAnchor="middle"
              fill="currentColor"
              fontSize="13"
            >
              retrieve
            </text>
          </svg>
          <span className="s-graph-chip">
            <Network size={13} /> Context, connected.
          </span>
        </div>
      )}
      {project.visual === "surface" && (
        <div className="s-surface-art">
          <svg viewBox="0 0 520 270">
            {Array.from({ length: 22 }, (_, j) => (
              <polyline
                key={j}
                points={Array.from({ length: 35 }, (_, i) => {
                  const x = (i / 34) * 2 - 1,
                    y = (j / 21) * 2 - 1;
                  return `${260 + x * 170 + y * 65},${155 + y * 70 - 85 * Math.exp(-(x * x + y * y) * 2) + Math.sin(x * 4 + y * 2) * 12}`;
                }).join(" ")}
                fill="none"
                stroke="currentColor"
                opacity={0.25 + j / 35}
                strokeWidth=".9"
              />
            ))}
            {Array.from({ length: 25 }, (_, i) => (
              <polyline
                key={i}
                points={Array.from({ length: 30 }, (_, j) => {
                  const x = (i / 24) * 2 - 1,
                    y = (j / 29) * 2 - 1;
                  return `${260 + x * 170 + y * 65},${155 + y * 70 - 85 * Math.exp(-(x * x + y * y) * 2) + Math.sin(x * 4 + y * 2) * 12}`;
                }).join(" ")}
                fill="none"
                stroke="currentColor"
                opacity=".35"
                strokeWidth=".7"
              />
            ))}
            <text x="25" y="245" fill="currentColor" fontSize="12">
              ∂u/∂t + ℒu = 0
            </text>
            <text x="365" y="245" fill="currentColor" fontSize="11">
              DGM × MONTE CARLO
            </text>
          </svg>
          <span className="s-art-note">Illustrative solution surface</span>
        </div>
      )}
      {project.visual === "document" && (
        <div className="s-document-art">
          <div className="s-paper">
            <FileText size={20} />
            <span>DOCUMENT / स्रोत</span>
            <i />
            <i />
            <i />
            <b>क्या मॉडल ने पढ़ा?</b>
            <i />
            <i />
            <div className="s-scan-box" />
          </div>
          <div className="s-document-result">
            <span>COUNTERFACTUAL LADDER</span>
            <p>Image quality</p>
            <p>Text recognition</p>
            <p>Reasoning</p>
            <b>Locate the failure.</b>
          </div>
        </div>
      )}
      {project.visual === "proxy" && (
        <div className="s-proxy-art">
          <div>
            <Terminal size={23} />
            <span>CLIENT</span>
          </div>
          <i />
          <div className="s-proxy-core">
            <ShieldCheck size={30} />
            <span>PROXY / C</span>
          </div>
          <i />
          <div>
            <LockKeyhole size={23} />
            <span>UPSTREAM</span>
          </div>
          <p>CONNECT · BIDIRECTIONAL TCP · END-TO-END TLS</p>
        </div>
      )}
    </div>
  );
}
