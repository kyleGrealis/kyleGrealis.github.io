import { useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { LAB_PROJECTS, type LabCategory, type LabProject } from "../content/lab";
import { LabDialog } from "../components/LabDialog";

const FILTERS: ("All" | LabCategory)[] = [
  "All",
  "Agents",
  "Edge & Infra",
  "Open Source",
];

export function Lab() {
  const [filter, setFilter] = useState<"All" | LabCategory>("All");
  const [selected, setSelected] = useState<LabProject | null>(null);

  const visible =
    filter === "All"
      ? LAB_PROJECTS
      : LAB_PROJECTS.filter((project) => project.category === filter);

  return (
    <section>
      <div className="page-intro">
        <h1 className="display-title">Experiments, daemons, and tooling.</h1>
        <p className="lead-copy">
          Things I actually run every day: agentic workflows, Cloudflare edge
          pipelines, declarative homelab infrastructure, and a handful of
          open-source tools. Click any card to peek under the hood.
        </p>

        <div className="filter-bar" role="group" aria-label="Filter projects">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              className="filter-pill"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="lab-grid">
        {visible.map((project, index) => (
          <button
            key={project.id}
            type="button"
            className="lab-card stagger-item"
            style={{ "--stagger-index": index } as CSSProperties}
            onClick={() => setSelected(project)}
          >
            <div className="lab-card-top">
              <span className="status-pill">
                <span
                  className="status-dot"
                  style={{ backgroundColor: project.accentHue }}
                />
                {project.status}
              </span>
              <span className="category-tag">{project.category}</span>
            </div>

            <h2>{project.title}</h2>
            <p>{project.summary}</p>

            <div className="stack-row">
              {project.stack.map((tech) => (
                <span key={tech} className="stack-chip">
                  {tech}
                </span>
              ))}
            </div>

            <span className="card-cue">
              Inspect architecture
              <ArrowUpRight size={15} />
            </span>
          </button>
        ))}
      </div>

      <LabDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
