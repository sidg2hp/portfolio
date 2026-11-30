import { BriefcaseBusiness, GraduationCap, Trophy, Code2 } from "lucide-react";
import { experiences } from "../content/showcase";
import "../career-highlights.css";

const milestones = [
  {
    value: "3×",
    title: "Hackathon winner",
    detail: "Building ideas into working technology.",
    icon: Trophy,
  },
  {
    value: "Expert",
    title: "Codeforces · peak 1607",
    detail: "Competitive programming & problem solving.",
    icon: Code2,
    link: "https://codeforces.com/profile/sisyphus_7",
  },
  {
    value: "AIR 1489",
    title: "JEE Advanced 2023",
    detail: "All India Rank in the engineering entrance examination.",
    icon: GraduationCap,
  },
  {
    value: "AIR 841",
    title: "KVPY SA 2020",
    detail: "National Science Fellowship · DST, Government of India.",
    icon: GraduationCap,
  },
];

export function CareerHighlights() {
  return (
    <div className="career-highlights">
      <section
        id="experience"
        className="career-experience s-section"
        aria-labelledby="experience-heading"
      >
        <div className="s-wrap">
          <div className="career-heading">
            <div>
              <span className="s-eyebrow">Internships & research</span>
              <h2 id="experience-heading">
                Real teams.
                <br />
                <span>Work I’ve owned.</span>
              </h2>
            </div>
            <p>
              AI evaluation at Whollar. Production engineering at Hiring Bazaar
              AI. Scientific ML research at IIT Roorkee.
            </p>
          </div>
          <div className="career-grid">
            {experiences.map((item, index) => (
              <article
                key={item.company}
                className={`career-card career-card-${index}`}
              >
                <div className="career-card-top">
                  {index === 2 ? (
                    <GraduationCap size={22} />
                  ) : (
                    <BriefcaseBusiness size={22} />
                  )}
                  <span>{item.period}</span>
                </div>
                <h3>{item.company}</h3>
                <p className="career-role">{item.role}</p>
                <span className="career-context">{item.label}</span>
                <h4>{item.summary}</h4>
                <p className="career-description">{item.text}</p>
                <div className="career-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section
        id="achievements"
        className="career-achievements s-wrap"
        aria-labelledby="achievements-heading"
      >
        <div className="career-heading">
          <div>
            <span className="s-eyebrow">Achievements</span>
            <h2 id="achievements-heading">
              A few hard-earned
              <br />
              <span>milestones.</span>
            </h2>
          </div>
          <p>
            Competitive problem solving, national examinations, and turning
            ideas into things that work.
          </p>
        </div>
        <div className="milestone-grid">
          {milestones.map((item) => (
            <article key={item.title} className="milestone-card">
              <item.icon size={22} aria-hidden="true" />
              <strong>{item.value}</strong>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              {item.link && (
                <a href={item.link} target="_blank" rel="noreferrer">
                  View Codeforces profile
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
