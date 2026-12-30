import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Search, X } from "lucide-react";
import { caseStudies, moreWork, type CaseStudy } from "../content/showcase";
import { profile } from "../content/profile";
import { EchoPreview, GuardPreview, KnowwisePreview, NexusPreview, SetuPreview, TrafficPreview } from "./ProjectPreviews";

const featured = [
  { id: "knowwise", Preview: KnowwisePreview },
  { id: "agentguard", Preview: GuardPreview },
  { id: "nexus-agile", Preview: NexusPreview },
  { id: "trafficpulse", Preview: TrafficPreview },
  { id: "echomind", Preview: EchoPreview },
  { id: "setu", Preview: SetuPreview },
].map(({ id, Preview }) => ({ project: caseStudies.find((item) => item.id === id)!, Preview }));

const catalog = [...caseStudies].sort(
  (left, right) => Number(right.id === "knowwise") - Number(left.id === "knowwise"),
);
const filters = ["All work", "Agents & retrieval", "Machine learning", "Research", "Systems"] as const;
type OpenProject = (project: CaseStudy) => void;

export function FeaturedWork({ onSelect }: { onSelect: OpenProject }) {
  return (
    <section id="work" className="folio-selected s-wrap" aria-labelledby="selected-heading">
      <div className="folio-section-head">
        <h2 id="selected-heading">Selected work</h2>
        <a className="folio-inline-link" href="#archive">All projects <ArrowDown size={17} /></a>
      </div>
      <div className="folio-feature-grid">
        {featured.map(({ project, Preview }) => (
          <article key={project.id} className={`folio-feature folio-feature-${project.id}`}>
            <div className="folio-feature-caption">
              <h3>{project.title}</h3>
              <p>{project.subtitle}</p>
            </div>
            <Preview />
            <div className="feature-links">
              <button type="button" onClick={() => onSelect(project)} aria-label={`Read ${project.title} case study`}>
                Case study <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} demo`}>Live demo <ArrowUpRight size={15} aria-hidden="true" /></a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function WorkCatalog({ onSelect }: { onSelect: OpenProject }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All work");
  const [search, setSearch] = useState("");
  const terms = search.trim().toLowerCase().replace(/[–—]/g, "-").split(/\s+/).filter(Boolean);
  const visible = catalog.filter((project) => {
    const text = [project.id, project.title, project.description, project.category, ...project.stack].join(" ").toLowerCase().replace(/[–—]/g, "-");
    return (filter === "All work" || filter === project.category) && terms.every((term) => text.includes(term));
  });

  return (
    <section id="archive" className="folio-catalog s-wrap" aria-labelledby="archive-heading">
      <div className="folio-section-head">
        <h2 id="archive-heading">Project archive</h2>
        <a className="folio-inline-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={16} /></a>
      </div>
      <div className="folio-catalog-tools">
        <div className="folio-search">
          <Search size={19} aria-hidden="true" />
          <input type="search" name="project-search" autoComplete="off" aria-label="Search projects by name or technology" placeholder="Search projects or technologies…" value={search} onChange={(event) => setSearch(event.target.value)} />
        </div>
        <div className="folio-filters" role="group" aria-label="Filter projects by discipline">
          {filters.map((item) => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
      </div>
      <p className="folio-result-count" role="status">{visible.length} {visible.length === 1 ? "project" : "projects"}</p>
      {visible.length ? (
        <ul className="folio-project-list">
          {visible.map((project) => (
            <li key={project.id}>
              <button type="button" className="folio-project-row" onClick={() => onSelect(project)}>
                <span className="folio-project-name">{project.title}</span>
                <span className="folio-project-description">{project.description}</span>
                <span className="folio-project-discipline">{project.category}</span>
                <ArrowRight size={19} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="folio-empty">
          <p>No projects match the current search and filter.</p>
          <button type="button" className="folio-inline-link" onClick={() => { setSearch(""); setFilter("All work"); }}><X size={16} /> Clear search and filters</button>
        </div>
      )}
      <div className="folio-other-work">
        {moreWork.map((item) => (
          <a key={item.url} href={item.url} target="_blank" rel="noreferrer">
            <span><strong>{item.name}</strong><small>{item.discipline} · {item.detail}</small></span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
