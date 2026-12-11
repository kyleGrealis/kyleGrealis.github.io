import type { CSSProperties, MouseEvent } from "react";
import { ArrowRight, ArrowUpRight, FileText, Mail } from "lucide-react";
import { useViewNavigate } from "../hooks/useViewNavigate";

const FOCUS_ITEMS = [
  {
    index: "01",
    title: "Agentic Dev Loops",
    body: "Multi-persona Slack & Discord agent daemons, scoped MCP servers, and local-first Markdown knowledge graphs that run across my whole fleet.",
  },
  {
    index: "02",
    title: "Edge & Fleet Infra",
    body: "Cloudflare Workers, R2, and D1 SQLite rollups at the edge, paired with CachyOS, declarative NixOS, and Tailscale at home.",
  },
  {
    index: "03",
    title: "Developer Tooling",
    body: "CLI scaffolding engines, decoupled template systems, and cloud-backed open-source packages built to kill repetitive boilerplate.",
  },
];

export function Home() {
  const viewNavigate = useViewNavigate();

  const goTo = (to: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    viewNavigate(to);
  };

  return (
    <section>
      <div className="hero-grid">
        <div>
          <h1 className="display-title">
            I build tools, agent workflows, and cloud pipelines.
          </h1>
          <p className="lead-copy">
            Hey, I&apos;m Kyle. After 20 years as a respiratory therapist and
            Army veteran, I moved into software and data engineering. Today I
            spend my time shipping TypeScript, Cloudflare edge services,
            autonomous agent setups, and declarative Linux fleets.
          </p>
          <p className="lead-copy">
            No hot takes, no performative feed posts. I just like building
            useful things and putting them here.
          </p>

          <div className="hero-actions">
            <a href="/lab" className="pill-btn primary" onClick={goTo("/lab")}>
              Explore the Lab
              <ArrowRight size={16} />
            </a>
            <a
              href="/static/files/KGrealis_cv.pdf"
              target="_blank"
              rel="noreferrer"
              className="pill-btn"
            >
              <FileText size={16} />
              CV
            </a>
            <a href="mailto:mail@kylegrealis.com" className="pill-btn">
              <Mail size={16} />
              Email
            </a>
          </div>
        </div>

        <div className="portrait-frame">
          <img
            src="/static/images/kyle.jpg"
            alt="Kyle Grealis"
            fetchPriority="high"
          />
        </div>
      </div>

      <div className="section-block">
        <div className="section-header">
          <h2 className="section-heading">What I&apos;m tinkering with</h2>
          <a href="/lab" className="section-link" onClick={goTo("/lab")}>
            See all experiments
            <ArrowUpRight size={15} />
          </a>
        </div>

        <ol className="focus-list">
          {FOCUS_ITEMS.map((item, idx) => (
            <li
              key={item.index}
              className="focus-row stagger-item"
              style={{ "--stagger-index": idx } as CSSProperties}
            >
              <span className="focus-num" aria-hidden="true">
                {item.index}
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
