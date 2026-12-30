import React, { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Link2,
  CheckCheck,
  Command,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  Menu,
  Pause,
  Play,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { profile } from "../content/profile";
import {
  caseStudies,
  experiences,
  type CaseStudy,
} from "../content/showcase";
import { FeaturedWork, WorkCatalog } from "./WorkCatalog";
import { setuProject, setuCompression } from "../content/setu";
import "../folio.css";

import { CareerHighlights } from "./CareerHighlights";
import { EngineeringLab } from "./EngineeringLab";
import { ProjectVisual } from "./ProjectVisual";

const navigation = [
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Archive", "#archive"],
  ["Lab", "#lab"],
  ["Contact", "#contact"],
];

const recruiterProjects = ["agentguard", "setu", "nexus-agile", "p2p-web-share"]
  .map((id) => caseStudies.find((project) => project.id === id)!);
const resumes = [
  [
    "Software engineering",
    "Backend, systems & production ownership",
    "/resumes/Siddhartha_Goswami_Software.pdf",
  ],
  [
    "AI / ML research",
    "Evaluation, scientific ML & research",
    "/resumes/Siddhartha_Goswami_ML_Research.pdf",
  ],
  [
    "Systems engineering",
    "Networking, concurrency & secure workflows",
    "/resumes/Siddhartha_Goswami_Systems.pdf",
  ],
];
function readProjectLink() {
  const id = new URLSearchParams(window.location.search).get("project");
  return caseStudies.find((project) => project.id === id) ?? null;
}

function writeProjectLink(project: CaseStudy | null) {
  const url = new URL(window.location.href);
  if (project) url.searchParams.set("project", project.id);
  else url.searchParams.delete("project");
  if (url.href !== window.location.href) window.history.replaceState(window.history.state, "", url);
  return url.href;
}

function SetuComparison() {
  const [dimensions, setDimensions] = useState<keyof typeof setuCompression>(128);
  const result = setuCompression[dimensions];
  return (
    <section className="folio-comparison" aria-labelledby="setu-comparison-heading">
      <h3 id="setu-comparison-heading">Storage vs. retrieval</h3>
      <div className="folio-filters" role="group" aria-label="Embedding dimensions">
        {([768, 128] as const).map((size) => (
          <button key={size} type="button" aria-pressed={size === dimensions} onClick={() => setDimensions(size)}>{size} dimensions</button>
        ))}
      </div>
      <dl aria-live="polite">
        <div><dt>Raw vector size</dt><dd>{result.bytes.toLocaleString("en-US")} bytes</dd></div>
        <div><dt>Native Hindi Recall@5</dt><dd>{result.recall}</dd></div>
      </dl>
      <p>Recorded on the same 100 MIRACL Hindi development queries in a 3,342-passage candidate pool. Vector size assumes 32-bit floats per dimension.</p>
    </section>
  );
}

export const PortfolioHome: React.FC<{ onOpenDesktop: () => void }> = ({
  onOpenDesktop,
}) => {
  const [motionPaused, setMotionPaused] = useState(false);
  const [menu, setMenu] = useState(false);
  const [art, setArt] = useState(() => {
    try {
      const saved = localStorage.getItem("sidg-art");
      return ["paper", "blueprint", "noir"].includes(saved ?? "")
        ? saved!
        : "paper";
    } catch {
      return "paper";
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("sidg-art", art);
    } catch {}
  }, [art]);
  const [selected, setSelected] = useState<CaseStudy | null>(readProjectLink);
  const [linkNotice, setLinkNotice] = useState("");
  const [utility, setUtility] = useState<"resume" | "command" | "brief" | null>(
    null,
  );
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const modalOpen = Boolean(selected || utility);
  const openProject = (project: CaseStudy) => {
    writeProjectLink(project);
    setUtility(null);
    setSelected(project);
    setQuery("");
    setLinkNotice("");
  };
  const close = () => {
    dialog.current?.close();
    setSelected(null);
    setUtility(null);
    setQuery("");
  };
  useEffect(() => {
    if (!modalOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [modalOpen]);
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else {
          setSelected(null);
          setUtility("command");
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => {
      window.removeEventListener("keydown", handler);
      clearTimeout(copyTimer.current);
    };
  }, []);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyError(false);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError(true);
    }
  };
  const commands = [
    ...navigation.map(([name, href]) => ({
      name: `Go to ${name.toLowerCase()}`,
      action: () => {
        close();
        window.location.hash = href;
      },
    })),
    ...caseStudies.map((project) => ({
      name: `Case study: ${project.title}`,
      action: () => {
        openProject(project);
      },
    })),
    {
      name: "Recruiter speedrun: 60-second brief",
      action: () => {
        setSelected(null);
        setUtility("brief");
        setQuery("");
      },
    },
    {
      name: "Download a resume",
      action: () => {
        setUtility("resume");
        setQuery("");
      },
    },
    {
      name: "Enter Ubuntu workspace",
      action: () => {
        close();
        onOpenDesktop();
      },
    },
  ].filter((item) => item.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <MotionConfig reducedMotion={motionPaused ? "always" : "user"}>
      <div
        className="studio folio"
        data-art={art}
        data-motion={motionPaused ? "paused" : "playing"}
      >
        <a className="s-skip" href="#main">
          Skip to content
        </a>
        <motion.div className="s-progress" style={{ scaleX }} />
        <header className="s-header">
          <div className="s-nav s-wrap">
            <a
              className="s-brand"
              href="#top"
              aria-label="Siddhartha Goswami home"
            >
              s<span>g</span>
              <i>.</i>
            </a>
            <nav
              className={menu ? "s-navigation is-open" : "s-navigation"}
              aria-label="Main navigation"
            >
              {navigation.map(([name, href]) => (
                <a key={name} href={href} onClick={() => setMenu(false)}>
                  {name}
                </a>
              ))}
            </nav>
            <div className="s-nav-actions">
              <button
                className="s-command-button"
                aria-label="Open command menu"
                onClick={() => setUtility("command")}
              >
                <Command size={14} />
                <kbd>K</kbd>
              </button>
              <button
                className="s-resume-button"
                onClick={() => setUtility("resume")}
              >
                Résumé <Download size={14} />
              </button>
              <button
                className="s-menu-button"
                onClick={() => setMenu(!menu)}
                aria-expanded={menu}
                aria-label={menu ? "Close navigation" : "Open navigation"}
              >
                {menu ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </header>
        <main id="main">
          <section className="folio-hero s-wrap" id="top" aria-labelledby="hero-title">
            <div className="folio-hero-copy">
              <p className="folio-label folio-role">AI systems · Machine learning · Software</p>
              <motion.h1
                id="hero-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35 }}
              >
                Siddhartha<br />Goswami<span>.</span>
              </motion.h1>
              <div className="folio-education">
                <GraduationCap size={23} aria-hidden="true" />
                <div>
                  <strong>4th-year student at IIT Roorkee</strong>
                  <span>BS–MS Mathematics &amp; Computing · 2023–2028</span>
                </div>
              </div>
              <p className="folio-intro">
                I build and evaluate AI systems, from multilingual search and agent release testing to the interfaces people use to inspect the results.
              </p>
              <div className="folio-hero-actions">
                <a className="folio-primary" href="#work">Selected work <ArrowDown size={17} /></a>
                <button className="folio-inline-link" onClick={() => setUtility("brief")}>60-second brief <ArrowRight size={17} /></button>
              </div>
              <div className="folio-hero-links">
                <a href="#experience">Internships</a>
                <a href="#achievements">Achievements</a>
                <a href="#desktop"><Terminal size={15} /> Ubuntu mode</a>
              </div>
            </div>
            <article className="folio-spotlight" aria-labelledby="spotlight-title">
              <div className="folio-spotlight-top">
                <span className="folio-label">Retrieval research</span>
                <a href={setuProject.demo} target="_blank" rel="noreferrer">Open demo <ArrowUpRight size={15} /></a>
              </div>
              <button type="button" className="folio-spotlight-cover" onClick={() => openProject(setuProject)} aria-label="Read Setu case study">
                <img src="/projects/setu-search.png" alt="" fetchPriority="high" />
                <span><ArrowUpRight size={25} /></span>
              </button>
              <div className="folio-spotlight-caption">
                <div>
                  <h2 id="spotlight-title"><button type="button" onClick={() => openProject(setuProject)}>Setu <span lang="hi">सेतु</span></button></h2>
                  <p>Hindi–English search and retrieval evaluation.</p>
                </div>
                <div className="folio-spotlight-stat">
                  <strong>83.3%</strong>
                  <span>fewer raw vector bytes<br />128d vs. 768d</span>
                </div>
              </div>
            </article>
          </section>
          <FeaturedWork onSelect={openProject} />
          <CareerHighlights />
          <WorkCatalog onSelect={openProject} />
          <div id="lab">
            <div className="s-wrap s-section">
              <EngineeringLab onSelect={openProject} />
            </div>
          </div>
          <section
            className="s-about s-section"
            id="about"
            aria-labelledby="about-heading"
          >
            <div className="s-wrap s-about-grid">
              <div className="folio-about-title">
                <h2 id="about-heading">About</h2>
                <a className="folio-inline-link" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={16} /></a>
              </div>
              <div className="s-about-copy">
                <p>
                  I'm Siddhartha, a fourth-year Mathematics & Computing student
                  at IIT Roorkee. My work spans AI agents, machine learning,
                  full-stack development, and systems programming. I use
                  mathematics to reason about the tradeoffs and engineering to
                  put that reasoning to work.
                </p>
                <p>
                  I’m drawn to the moments where a model looks right but
                  something doesn’t add up. That instinct has taken me from
                  neural PDE solvers to agent evaluation, retrieval systems, and
                  a proxy server written in C.
                </p>
                <p>
                  I care about what ships. I also care about what the tests
                  actually prove.
                </p>
                <div className="s-education">
                  <span>BS–MS · Mathematics & Computing</span>
                  <strong>Indian Institute of Technology Roorkee</strong>
                  <small>2023 — 2028</small>
                </div>
              </div>
            </div>
            <div className="s-wrap s-toolkit">
              <h3>Tools I use</h3>
              <div>
                <span>
                  <b>Build</b>Python · C / C++ · TypeScript · SQL
                </span>
                <span>
                  <b>Learn</b>PyTorch · scikit-learn · NumPy · Pandas
                </span>
                <span>
                  <b>Connect</b>LangGraph · MCP · BM25 · FAISS · Neo4j
                </span>
                <span>
                  <b>Ship</b>FastAPI · Django · Docker · Pytest · CI/CD
                </span>
              </div>
            </div>
          </section>
          <section
            className="s-contact s-section s-wrap"
            id="contact"
            aria-labelledby="contact-heading"
          >
            <div className="s-contact-title">
              <h2 id="contact-heading">
Get in touch
              </h2>
              <a
                className="s-contact-circle"
                href={`mailto:${profile.email}`}
                aria-label="Email Siddhartha"
              >
                <Mail size={30} strokeWidth={1.3} />
              </a>
            </div>
            <div className="s-contact-bottom">
              <div>
                <a className="s-email" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <button onClick={copyEmail} aria-label="Copy email address">
                  {copied ? <CheckCheck size={17} /> : <Copy size={17} />}
                </button>
                <span className="s-copy-status" role="status">
                  {copied
                    ? "Copied"
                    : copyError
                      ? "Please use the email link"
                      : ""}
                </span>
                <p>
                  Open to internships, research, and ambitious collaborations.
                </p>
              </div>
              <div className="s-socials">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github size={17} /> GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={17} /> LinkedIn
                </a>
                <button onClick={() => setUtility("resume")}>
                  <FileText size={17} /> Résumé
                </button>
              </div>
            </div>
          </section>
          <section className="s-desktop-invite s-wrap">
            <div>
              <Terminal size={21} />
              <span>
                <b>Ubuntu workspace</b>
                <small>Explore the portfolio through desktop apps and a terminal.</small>
              </span>
            </div>
            <a href="#desktop">Enter Ubuntu workspace <ArrowUpRight size={16} /></a>
          </section>
        </main>
        <footer className="s-footer s-wrap">
          <a className="s-brand" href="#top">
            s<span>g</span>
            <i>.</i>
          </a>
          <span>© {new Date().getFullYear()} Siddhartha Goswami</span>
          <div className="folio-preferences">
            <label>Theme <select value={art} onChange={(event) => setArt(event.target.value)}>
              <option value="paper">Paper</option>
              <option value="blueprint">Blueprint</option>
              <option value="noir">Noir</option>
            </select></label>
            <button type="button" aria-pressed={motionPaused} aria-label="Pause animations" onClick={() => setMotionPaused(!motionPaused)}>
              {motionPaused ? <Play size={15} /> : <Pause size={15} />}
            </button>
          </div>
          <a href="#top">Back to top</a>
        </footer>
        <dialog
          ref={dialog}
          className={`s-dialog ${utility === "command" ? "s-command-dialog" : ""}`}
          onClose={() => {
            writeProjectLink(null);
            setSelected(null);
            setUtility(null);
            setQuery("");
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
          aria-labelledby="s-dialog-title"
        >
          <div className="s-dialog-panel">
            <button
              className="s-dialog-close"
              onClick={close}
              aria-label="Close dialog"
            >
              <X size={22} />
            </button>
            {selected && (
              <>
                {selected.screenshot ? <img className="folio-case-screenshot" src={selected.screenshot.src} alt={selected.screenshot.alt} /> : <ProjectVisual project={selected} />}
                <div className="s-case-body">
                  <span className="s-eyebrow">
                    {selected.category} / {selected.year}
                  </span>
                  <h2 id="s-dialog-title">{selected.title}</h2>
                  <p className="s-case-subtitle">{selected.subtitle}</p>
                  <button type="button" className="folio-inline-link" onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(writeProjectLink(selected));
                      setLinkNotice("Link copied");
                    } catch {
                      setLinkNotice("The case study link is in your address bar.");
                    }
                  }}><Link2 size={16} /> Copy case study link</button>
                  <span className="folio-link-notice" role="status">{linkNotice}</span>
                  <div className="s-case-metric">
                    <strong>{selected.metric}</strong>
                    <span>{selected.metricLabel}</span>
                  </div>
                  {selected.id === "setu" && <SetuComparison />}
                  <div className="s-case-flow" aria-label="Architecture">
                    {selected.flow.map((item, index) => (
                      <React.Fragment key={item}>
                        {index > 0 && <span aria-hidden="true">/</span>}
                        <b>{item}</b>
                      </React.Fragment>
                    ))}
                  </div>
                  {[
                    ["The problem", selected.problem],
                    ["What I built", selected.approach],
                    ["What the evidence says", selected.evidence],
                    ["Limitations", selected.limitation],
                  ].map(([heading, text]) => (
                    <section className="s-case-section" key={heading}>
                      <h3>{heading}</h3>
                      <p>{text}</p>
                    </section>
                  ))}
                  <div className="s-tags">
                    {selected.stack.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  {selected.demo && (
                    <section className="s-case-section">
                      <h3>Try the live build</h3>
                      <p>{selected.demoNote}</p>
                      <a
                        className="s-button"
                        href={selected.demo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Play size={16} /> Launch demo{" "}
                        <ExternalLink size={14} />
                      </a>
                    </section>
                  )}
                  <a
                    className="s-button"
                    href={selected.repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github size={16} /> Inspect the source{" "}
                    <ExternalLink size={14} />
                  </a>
                </div>
              </>
            )}
            {utility === "brief" && (
              <div className="s-utility-body r-brief">
                <span className="s-eyebrow">
                  Experience and selected work
                </span>
                <h2 id="s-dialog-title">60-second brief</h2>
                <p>
                  {profile.name} · BS–MS Mathematics & Computing, IIT Roorkee ·
                  2023–2028
                </p>
                <div className="r-brief-experience">
                  {experiences.map((item) => (
                    <div key={item.company}>
                      <strong>{item.company}</strong>
                      <span>{item.role}</span>
                      <small>{item.period}</small>
                    </div>
                  ))}
                </div>
                <h3>Selected case studies</h3>
                <div className="r-brief-builds">
                  {recruiterProjects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => openProject(project)}
                    >
                      <span>{project.category}</span>
                      <strong>{project.title}</strong>
                      <small>{project.subtitle}</small>
                    </button>
                  ))}
                </div>
                <div className="r-brief-actions">
                  <button
                    className="s-button"
                    onClick={() => setUtility("resume")}
                  >
                    <FileText size={16} />
                    Choose a résumé
                  </button>
                  <a href={`mailto:${profile.email}`}>
                    <Mail size={16} />
                    Email Siddhartha
                  </a>
                </div>
              </div>
            )}
            {utility === "resume" && (
              <div className="s-utility-body">
                <h2 id="s-dialog-title">Download a résumé</h2>
                <div className="s-resume-options">
                  {resumes.map(([title, detail, href]) => (
                    <a href={href} target="_blank" rel="noreferrer" key={title}>
                      <FileText size={23} />
                      <span>
                        <strong>{title}</strong>
                        <small>{detail}</small>
                      </span>
                      <Download size={18} />
                    </a>
                  ))}
                </div>
                <small>PDF · Opens in a new tab</small>
              </div>
            )}
            {utility === "command" && (
              <div className="s-command-body">
                <h2 id="s-dialog-title">Quick navigation</h2>
                <label>
                  <Search size={20} />
                  <input
                    autoFocus
                    type="search"
                    aria-label="Search projects and navigation"
                    placeholder="Search work, sections, or actions…"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                </label>
                <div className="s-command-results">
                  {commands.map((item) => (
                    <button key={item.name} onClick={item.action}>
                      {item.name}
                      <span>↵</span>
                    </button>
                  ))}
                  {!commands.length && (
                    <p>No matches. Try “research”, “resume”, or “work”.</p>
                  )}
                </div>
                <small>
                  <kbd>Esc</kbd> to close · <kbd>Tab</kbd> to navigate ·{" "}
                  <kbd>Enter</kbd> to select
                </small>
              </div>
            )}
          </div>
        </dialog>
      </div>
    </MotionConfig>
  );
};
