import { useEffect, useState } from "react";
import { Download, ExternalLink, FileText } from "lucide-react";
const variants = [
  [
    "software",
    "Software engineering",
    "/resumes/Siddhartha_Goswami_Software.pdf",
  ],
  [
    "research",
    "AI / ML research",
    "/resumes/Siddhartha_Goswami_ML_Research.pdf",
  ],
  ["systems", "Systems engineering", "/resumes/Siddhartha_Goswami_Systems.pdf"],
];
export function ResumeApp() {
  const [selected, setSelected] = useState("software");
  const current = variants.find((item) => item[0] === selected)!;
  return (
    <div className="workspace-resume">
      <header>
        <div>
          <FileText size={19} />
          <strong>Résumé library</strong>
        </div>
        <label>
          Perspective
          <select
            value={selected}
            onChange={(event) => setSelected(event.target.value)}
            aria-label="Resume perspective"
          >
            {variants.map(([id, title]) => (
              <option key={id} value={id}>
                {title}
              </option>
            ))}
          </select>
        </label>
        <div>
          <a href={current[2]} target="_blank" rel="noreferrer">
            <ExternalLink size={15} /> Open PDF
          </a>
          <a href={current[2]} download>
            <Download size={15} /> Download
          </a>
        </div>
      </header>
      <iframe
        key={selected}
        src={current[2]}
        title={`${current[1]} resume PDF`}
      />
      <p>
        If your browser cannot display the PDF, use Open PDF or Download above.
      </p>
    </div>
  );
}
