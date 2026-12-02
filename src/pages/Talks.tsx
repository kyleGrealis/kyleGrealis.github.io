import type { CSSProperties } from "react";
import { ArrowUpRight, FileText, GraduationCap } from "lucide-react";
import { TALKS } from "../content/lab";

export function Talks() {
  return (
    <section>
      <div className="page-intro">
        <h1 className="display-title">Decks, demos, and published work.</h1>
        <p className="lead-copy">
          Slide decks from recent conferences (served from my own edge-tunneled
          slides host) plus direct links to publications and my full CV.
        </p>
      </div>

      <div className="talks-list">
        {TALKS.map((talk, index) => (
          <article
            key={talk.id}
            className="talk-card stagger-item"
            style={{ "--stagger-index": index } as CSSProperties}
          >
            <a
              href={talk.slidesUrl}
              target="_blank"
              rel="noreferrer"
              className="talk-thumb"
            >
              <img src={talk.image} alt={`${talk.title} slide preview`} />
            </a>

            <div>
              <div className="talk-meta">
                {talk.event} &middot; {talk.date}
              </div>
              <h2>{talk.title}</h2>
              <p>{talk.summary}</p>
              <a
                href={talk.slidesUrl}
                target="_blank"
                rel="noreferrer"
                className="pill-btn primary"
              >
                View Slides
                <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="receipts-bar">
        <p>Looking for peer-reviewed papers or the full formal bio?</p>
        <div className="receipts-actions">
          <a
            href="https://scholar.google.com/citations?hl=en&user=sdB7YAkAAAAJ"
            target="_blank"
            rel="noreferrer"
            className="pill-btn"
          >
            <GraduationCap size={16} />
            Google Scholar
            <ArrowUpRight size={15} />
          </a>
          <a
            href="/static/files/KGrealis_cv.pdf"
            target="_blank"
            rel="noreferrer"
            className="pill-btn"
          >
            <FileText size={16} />
            CV (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
