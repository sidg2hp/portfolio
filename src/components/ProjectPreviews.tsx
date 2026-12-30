import { useState, type CSSProperties } from "react";
import { setuCompression } from "../content/setu";
import "../project-previews.css";

function Choices({ label, options, active, onChange }: {
  label: string;
  options: readonly string[];
  active: number;
  onChange: (choice: number) => void;
}) {
  return (
    <div className="preview-choices" role="group" aria-label={label}>
      {options.map((option, index) => (
        <button key={option} type="button" aria-pressed={active === index} onClick={() => onChange(index)}>
          {option}
        </button>
      ))}
    </div>
  );
}

export function SetuPreview() {
  const [view, setView] = useState(1);
  const dimensions = view === 0 ? 768 : 128;
  const evidence = setuCompression[dimensions];
  return (
    <div className="project-preview">
      <Choices label="Setu preview" options={["768d", "128d", "Search interface"]} active={view} onChange={setView} />
      <div className="setu-stage">
        {view === 2 ? (
          <img className="preview-enter" src="/projects/setu-search.png" alt="Setu’s search interface with an English and Hindi query example and retrieval settings" loading="lazy" />
        ) : (
          <div className="setu-reading" aria-live="polite">
            <p>{dimensions}-dimensional embedding</p>
            <dl>
              <div><dt>Bytes per vector</dt><dd>{evidence.bytes.toLocaleString("en-US")}</dd></div>
              <div><dt>Hindi Recall@5</dt><dd>{evidence.recall}</dd></div>
            </dl>
            <div className="preview-meter" aria-hidden="true"><i style={{ "--fill": evidence.bytes / setuCompression[768].bytes } as CSSProperties} /></div>
            <small>Recorded on 100 MIRACL Hindi development queries in a restricted passage pool.</small>
          </div>
        )}
      </div>
    </div>
  );
}

const knowwiseStages = [
  { name: "Route", title: "Choose a business domain", detail: "The router narrows the request to one of six domains before looking for evidence." },
  { name: "Retrieve", title: "Find relevant evidence", detail: "BM25 ranks document chunks and graph context connects related entities and passages." },
  { name: "Cite", title: "Return an inspectable answer", detail: "The answer points to its source chunks. When evidence is insufficient, Knowwise abstains." },
];

export function KnowwisePreview() {
  const [active, setActive] = useState(0);
  const stage = knowwiseStages[active];
  return (
    <div className="project-preview">
      <Choices label="Knowwise evidence workflow" options={knowwiseStages.map(({ name }) => name)} active={active} onChange={setActive} />
      <div className="knowwise-reading" aria-live="polite">
        <div key={stage.name} className="preview-enter">
          <strong>{stage.title}</strong>
          <p>{stage.detail}</p>
        </div>
        <div className="preview-meter" aria-hidden="true"><i style={{ "--fill": (active + 1) / knowwiseStages.length } as CSSProperties} /></div>
      </div>
    </div>
  );
}

const nexusPlans = [
  { points: 39, moves: 4, note: "Keeps every priority point on the default scenario." },
  { points: 31, moves: 1, note: "Defers PAY-144 to avoid three reassignments." },
];

export function NexusPreview() {
  const [objective, setObjective] = useState(0);
  const plan = nexusPlans[objective];
  return (
    <div className="project-preview preview-nexus">
      <Choices label="Planning objective" options={["Deadline first", "Fewest moves"]} active={objective} onChange={setObjective} />
      <div className="nexus-board" aria-live="polite">
        <p>Default payout release scenario</p>
        <div className="nexus-tally"><strong>{plan.points}<small> / 39</small></strong><span>priority points kept</span></div>
        <div className="preview-meter" aria-hidden="true"><i style={{ "--fill": plan.points / 39 } as CSSProperties} /></div>
        <div className="nexus-note"><b>{plan.moves} {plan.moves === 1 ? "reassignment" : "reassignments"}</b><span>{plan.note}</span></div>
      </div>
    </div>
  );
}

const passes = [19, 28, 29];

export function GuardPreview() {
  const [run, setRun] = useState(1);
  return (
    <div className="project-preview preview-guard">
      <Choices label="AgentGuard evaluation run" options={["Baseline", "Guarded", "Local Qwen"]} active={run} onChange={setRun} />
      <div className="guard-tally" aria-live="polite">
        <div><strong>{passes[run]}<small> / 30</small></strong><span> bundled scenarios passed</span></div>
        <span>{30 - passes[run]} failed</span>
      </div>
      <div className="guard-ledger" aria-hidden="true">
        {Array.from({ length: 30 }, (_, index) => <i key={index} data-passed={index < passes[run]}>{index < passes[run] ? "✓" : "×"}</i>)}
      </div>
      <small>Pass counts from the bundled fixture suite</small>
    </div>
  );
}

const trafficPolicies = [
  { ambulance: -20.5, trips: "−5.38", name: "Bus priority" },
  { ambulance: 17.5, trips: "−11.25", name: "Queue pressure" },
];

export function TrafficPreview() {
  const [policy, setPolicy] = useState(0);
  const result = trafficPolicies[policy];
  return (
    <div className="project-preview preview-traffic">
      <Choices label="Traffic signal policy" options={trafficPolicies.map(({ name }) => name)} active={policy} onChange={setPolicy} />
      <div className="traffic-layout">
        <div className="traffic-corridor" aria-hidden="true">
          <div className="corridor-road" />
          {["J1", "J2", "J3", "J4"].map((junction) => <span key={junction}>{junction}</span>)}
        </div>
        <dl className="traffic-reading" aria-live="polite">
          <div><dt>Ambulance travel time</dt><dd>{result.ambulance < 0 ? "−" : "+"}{Math.abs(result.ambulance).toFixed(2)} s</dd></div>
          <div><dt>Completed trips</dt><dd>{result.trips}</dd></div>
        </dl>
        <div className="traffic-delta" aria-hidden="true">
          <i style={{ "--delta": result.ambulance / 25 } as CSSProperties} />
        </div>
      </div>
      <small>Mean change vs. fixed signals, eight matched simulations with adaptive routing.</small>
    </div>
  );
}

const echoStages = [
  { label: "Record", title: "16 kHz audio", note: "The app records or accepts a speech clip." },
  { label: "Extract", title: "40 MFCC features", note: "MFCCs summarize the short-term spectral envelope." },
  { label: "Classify", title: "8 output classes", note: "The model estimates a score for each label." },
];

export function EchoPreview() {
  const [stage, setStage] = useState(0);
  const step = echoStages[stage];
  return (
    <div className="project-preview preview-echo">
      <Choices label="EchoMind processing stage" options={echoStages.map(({ label }) => label)} active={stage} onChange={setStage} />
      <div className="echo-layout">
        <div className="echo-pattern" data-stage={stage} aria-hidden="true">
          {Array.from({ length: stage === 2 ? 8 : 24 }, (_, index) => (
            <i key={index} style={{ "--amplitude": (stage === 2 ? 13 + (index * 17 % 53) : 11 + Math.abs(Math.sin(index * (stage ? .46 : 1.83))) * 60) / 100 } as CSSProperties} />
          ))}
        </div>
        <div className="echo-reading" aria-live="polite"><strong>{step.title}</strong><p>{step.note}</p></div>
      </div>
      <small>Pipeline illustration. Use the demo to analyze audio.</small>
    </div>
  );
}
