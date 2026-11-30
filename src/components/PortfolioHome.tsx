import React, { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import {
  BriefcaseBusiness,
  CheckCheck,
  ChevronDown,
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
  moreWork,
  type CaseStudy,
} from "../content/showcase";
import { BuildSelector, FeaturedBuilds, FieldNotes } from "./BuildSelector";

import { EngineeringLab } from "./EngineeringLab";
import { ProjectVisual } from "./ProjectVisual";

const navigation = [
  ["Work", "#work"],
  ["Lab", "#lab"],
  ["Experience", "#experience"],
  ["About", "#about"],
  ["Contact", "#contact"],
];
const filters = [
  "All work",
  "Agents & retrieval",
  "Machine learning",
  "Research",
  "Systems",
] as const;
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
const reveal = {
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.65 },
};

export const PortfolioHome: React.FC<{ onOpenDesktop: () => void }> = ({
  onOpenDesktop,
}) => {
  const [motionPaused, setMotionPaused] = useState(false);
  const [menu, setMenu] = useState(false);
  const [art, setArt] = useState(() => {
    try {
      const saved = localStorage.getItem("sidg-art");
      return ["arcade", "blueprint", "noir"].includes(saved ?? "")
        ? saved!
        : "arcade";
    } catch {
      return "arcade";
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("sidg-art", art);
    } catch {}
  }, [art]);
  const [filter, setFilter] = useState<(typeof filters)[number]>("All work");
  const [selected, setSelected] = useState<CaseStudy | null>(null);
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
        setUtility(null);
        setSelected(project);
        setQuery("");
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
  const visible = caseStudies.filter(
    (project) => filter === "All work" || project.category === filter,
  );

  return (
    <MotionConfig reducedMotion={motionPaused ? "always" : "user"}>
      <div
        className="studio"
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
          <section
            className="s-hero s-wrap r-hero"
            id="top"
            aria-labelledby="hero-title"
          >
            <div className="r-hero-meta">
              <span className="s-eyebrow">
                Siddhartha Goswami / Engineer & builder
              </span>
              <span>IIT Roorkee · India</span>
            </div>
            <div className="r-hero-layout">
              <div className="r-hero-copy">
                <motion.div
                  className="r-hello-sticker"
                  initial={{ rotate: -15, scale: 0.7 }}
                  animate={{ rotate: -5, scale: 1 }}
                  transition={{ type: "spring", stiffness: 140 }}
                >
                  HELLO, WORLD. <span>✳</span>
                </motion.div>
                <motion.h1
                  id="hero-title"
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65 }}
                >
                  I make <span>AI work.</span>
                  <br />
                  And software
                  <br />
                  that <em>goes further.</em>
                </motion.h1>
                <p className="s-hero-description">
                  I'm Siddhartha. I build agents, train models, ship full-stack
                  products, and get my hands dirty with systems.
                </p>
                <div className="s-hero-actions">
                  <a className="s-button" href="#work">
                    See selected builds <span>+</span>
                  </a>
                  <button
                    className="s-text-button"
                    onClick={() => setUtility("resume")}
                  >
                    <FileText size={16} /> Grab my résumé
                  </button>
                </div>
                <div className="r-hero-links">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    <Github size={16} />
                    GitHub
                  </a>
                  <a href={`mailto:${profile.email}`}>
                    <Mail size={16} />
                    Let's talk
                  </a>
                  <button onClick={onOpenDesktop}>
                    <Terminal size={16} />
                    Try Ubuntu mode
                  </button>
                  <button
                    className="r-speedrun-link"
                    onClick={() => setUtility("brief")}
                  >
                    <BriefcaseBusiness size={16} />
                    60-second brief
                  </button>
                </div>
              </div>
              <BuildSelector onSelect={setSelected} />
            </div>
            <div className="r-art-toolbar">
              <span>ONE ENGINEER. A FEW DIFFERENT FREQUENCIES.</span>
              <div role="group" aria-label="Portfolio art direction">
                <button
                  aria-label={
                    motionPaused
                      ? "Enable animations"
                      : "Pause decorative animations"
                  }
                  onClick={() => setMotionPaused(!motionPaused)}
                >
                  {motionPaused ? <Play size={14} /> : <Pause size={14} />}
                </button>
                <span>Art mode</span>
                {["arcade", "blueprint", "noir"].map((mode) => (
                  <button
                    key={mode}
                    aria-pressed={art === mode}
                    onClick={() => setArt(mode)}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </section>
          <FeaturedBuilds onSelect={setSelected} />
          <div className="s-credibility">
            <div className="s-wrap">
              <span>
                GROUNDED IN
                <br />
                <b>real work.</b>
              </span>
              <p>
                IIT <strong>Roorkee</strong>
              </p>
              <p>
                <strong>Whollar</strong>
                <small>AI research internship</small>
              </p>
              <p>
                <strong>Hiring Bazaar AI</strong>
                <small>Software engineering internship</small>
              </p>
              <a
                href="https://codeforces.com/profile/sisyphus_7"
                target="_blank"
                rel="noreferrer"
              >
                <strong>Codeforces Expert</strong>
                <small>Peak rating 1607</small>
              </a>
            </div>
          </div>
          <section
            className="s-work s-wrap s-section"
            id="archive"
            aria-labelledby="work-heading"
          >
            <motion.div {...reveal} className="s-section-heading">
              <div>
                <span className="s-eyebrow">The full project archive</span>
                <h2 id="work-heading">
                  There’s more in the repo.
                  <br />
                  <span>Pick your rabbit hole.</span>
                </h2>
              </div>
              <p>
                Agents, experiments, and systems.
                <br />
                The problem, the decisions, and the
                <br className="s-desktop-break" /> evidence behind each one.
              </p>
            </motion.div>
            <div className="s-work-toolbar">
              <div
                className="s-filters"
                role="group"
                aria-label="Filter projects"
              >
                {filters.map((item) => (
                  <button
                    key={item}
                    aria-pressed={filter === item}
                    onClick={() => setFilter(item)}
                  >
                    {item}
                    {item === "All work" && <span>{caseStudies.length}</span>}
                  </button>
                ))}
              </div>
              <span className="s-work-count" role="status">
                {visible.length} projects
              </span>
            </div>
            <div className="s-projects">
              {visible.map((project) => (
                <motion.article
                  {...reveal}
                  key={project.id}
                  className="s-project"
                >
                  <button
                    className="s-project-art-button"
                    onClick={() => setSelected(project)}
                    aria-label={`Read ${project.title} case study`}
                  >
                    <ProjectVisual project={project} />
                    <span className="s-project-hover">
                      Open case study <span>+</span>
                    </span>
                  </button>
                  <div className="s-project-content">
                    <div className="s-project-meta">
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3>
                      <button onClick={() => setSelected(project)}>
                        {project.title}
                        <span>+</span>
                      </button>
                    </h3>
                    <p>{project.description}</p>
                    <div className="s-project-bottom">
                      <span>{project.stack.slice(0, 3).join(" / ")}</span>
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Try ${project.title} live demo`}
                        >
                          Live demo
                        </a>
                      )}
                      <button
                        onClick={() => setSelected(project)}
                        aria-label={`Read the story of ${project.title}`}
                      >
                        The story <span>+</span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
            <div className="s-also-built">
              <div>
                <span className="s-eyebrow">Also on the workbench</span>
                <h3>Curiosity takes a few forms.</h3>
              </div>
              <div>
                {moreWork.map((item) => (
                  <a
                    href={item.url}
                    key={item.name}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>
                      <strong>{item.name}</strong>
                      <small>{item.discipline}</small>
                    </span>
                    <span className="s-more-detail">{item.detail}</span>
                    <Github size={18} />
                  </a>
                ))}
              </div>
            </div>
            <a
              className="s-github-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} /> Explore the complete GitHub{" "}
              <ExternalLink size={14} />
            </a>
          </section>
          <section
            className="s-experience s-section"
            id="experience"
            aria-labelledby="experience-heading"
          >
            <div className="s-wrap">
              <motion.div {...reveal} className="s-section-heading">
                <div>
                  <span className="s-eyebrow">Experience & research</span>
                  <h2 id="experience-heading">
                    Where theory
                    <br />
                    meets the real thing.
                  </h2>
                </div>
                <p>
                  Working with teams. Owning systems.
                  <br />
                  Asking better questions along the way.
                </p>
              </motion.div>
              <div className="s-timeline">
                {experiences.map((item, index) => (
                  <details
                    key={item.company}
                    className="s-experience-item"
                    open={index === 0}
                  >
                    <summary>
                      <span className="s-experience-period">{item.period}</span>
                      <span className="s-experience-title">
                        <strong>{item.company}</strong>
                        <span>{item.role}</span>
                      </span>
                      <span className="s-experience-label">{item.label}</span>
                      <ChevronDown size={19} />
                    </summary>
                    <div className="s-experience-body">
                      <h3>{item.summary}</h3>
                      <p>{item.text}</p>
                      <div className="s-tags">
                        {item.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>
          <div id="lab">
            <div className="s-wrap s-section">
              <EngineeringLab onSelect={setSelected} />
            </div>
          </div>
          <FieldNotes />
          <section
            className="s-about s-section"
            id="about"
            aria-labelledby="about-heading"
          >
            <div className="s-wrap s-about-grid">
              <motion.div {...reveal} className="s-about-art">
                <span className="s-eyebrow">
                  Engineer. Experimenter. Persistent debugger.
                </span>
                <div className="s-about-monogram">
                  s<span>g</span>
                  <i>.</i>
                </div>
                <div className="s-about-equation">
                  build → test → learn
                  <br />
                  <span>then make it better.</span>
                </div>
                <div className="s-about-art-footer">
                  <span>Mathematics & Computing</span>
                  <span>IIT Roorkee</span>
                </div>
              </motion.div>
              <motion.div {...reveal} className="s-about-copy">
                <span className="s-eyebrow">A little about me</span>
                <h2 id="about-heading">
                  I like making things
                  <br />
                  that hold up.
                </h2>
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
              </motion.div>
            </div>
            <div className="s-wrap s-toolkit">
              <h3>Tools follow the problem.</h3>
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
          <section className="s-proof s-wrap" aria-label="Achievements">
            <div>
              <strong>3×</strong>
              <span>Hackathon winner</span>
            </div>
            <div>
              <strong>1607</strong>
              <span>Codeforces peak · Expert</span>
            </div>
            <div>
              <strong>1489</strong>
              <span>All India Rank · JEE Advanced 2023</span>
            </div>
            <div>
              <strong>841</strong>
              <span>All India Rank · KVPY SA 2020</span>
            </div>
          </section>
          <section
            className="s-contact s-section s-wrap"
            id="contact"
            aria-labelledby="contact-heading"
          >
            <span className="s-eyebrow">The next interesting problem</span>
            <div className="s-contact-title">
              <h2 id="contact-heading">
                Have something
                <br />
                <em>worth building?</em>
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
                <b>A different way to look around.</b>
                <small>There’s an Ubuntu workspace in here, too.</small>
              </span>
            </div>
            <button onClick={onOpenDesktop}>
              Enter desktop mode <span>+</span>
            </button>
          </section>
        </main>
        <footer className="s-footer s-wrap">
          <a className="s-brand" href="#top">
            s<span>g</span>
            <i>.</i>
          </a>
          <span>© {new Date().getFullYear()} Siddhartha Goswami</span>
          <span>Built with curiosity. Backed by evidence.</span>
          <a href="#top">Back to top</a>
        </footer>
        <dialog
          ref={dialog}
          className={`s-dialog ${utility === "command" ? "s-command-dialog" : ""}`}
          onClose={() => {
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
                <ProjectVisual project={selected} />
                <div className="s-case-body">
                  <span className="s-eyebrow">
                    {selected.category} / {selected.year}
                  </span>
                  <h2 id="s-dialog-title">{selected.title}</h2>
                  <p className="s-case-subtitle">{selected.subtitle}</p>
                  <div className="s-case-metric">
                    <strong>{selected.metric}</strong>
                    <span>{selected.metricLabel}</span>
                  </div>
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
                    ["The honest boundary", selected.limitation],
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
                  Recruiter speedrun / 60-second brief
                </span>
                <h2 id="s-dialog-title">The useful version.</h2>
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
                <h3>Choose the evidence relevant to your team.</h3>
                <div className="r-brief-builds">
                  {["agentguard", "echomind", "knowwise", "netsentinel"].map(
                    (id) => {
                      const project = caseStudies.find((p) => p.id === id)!;
                      return (
                        <button
                          key={id}
                          onClick={() => {
                            setUtility(null);
                            setSelected(project);
                          }}
                        >
                          <span>{project.category}</span>
                          <strong>{project.title}</strong>
                          <small>{project.subtitle}</small>
                        </button>
                      );
                    },
                  )}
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
                <span className="s-eyebrow">The one-page version</span>
                <h2 id="s-dialog-title">Choose your lens.</h2>
                <p>
                  Three perspectives on the same work. Pick the résumé most
                  relevant to your team.
                </p>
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
                <h2 id="s-dialog-title">Find your way around.</h2>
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
