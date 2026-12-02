import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Github, Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import { useViewNavigate } from "../hooks/useViewNavigate";

interface LayoutProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { to: "/", label: "Home", routeKey: "home" },
  { to: "/lab", label: "Lab", routeKey: "lab" },
  { to: "/talks", label: "Talks", routeKey: "talks" },
] as const;

const ROUTE_TITLES: Record<string, string> = {
  home: "Kyle Grealis",
  lab: "Lab | Kyle Grealis",
  talks: "Talks | Kyle Grealis",
};

function routeKeyFromPath(pathname: string): string {
  if (pathname.startsWith("/lab")) return "lab";
  if (pathname.startsWith("/talks")) return "talks";
  return "home";
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const { scheme, toggle } = useTheme();
  const viewNavigate = useViewNavigate();
  const routeKey = routeKeyFromPath(location.pathname);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.route = routeKey;
    document.title = ROUTE_TITLES[routeKey] ?? "Kyle Grealis";
  }, [routeKey]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (to: string) => (event: MouseEvent<HTMLAnchorElement>) => {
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
    if (location.pathname !== to) {
      viewNavigate(to);
    }
  };

  return (
    <div className="app-shell">
      <div className="ambient-stage" aria-hidden="true" />

      <header
        className="site-header"
        data-scrolled={scrolled ? "true" : "false"}
      >
        <div className="header-inner">
          <a
            href="/"
            className="brand-link"
            onClick={handleNavClick("/")}
            aria-label="Kyle Grealis home"
          >
            <span className="brand-dot" aria-hidden="true" />
            <span className="brand-text">kylegrealis</span>
          </a>

          <nav className="nav-pill" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const active = routeKey === item.routeKey;
              return (
                <a
                  key={item.to}
                  href={item.to}
                  className="nav-link"
                  aria-current={active ? "page" : undefined}
                  onClick={handleNavClick(item.to)}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <a
              href="https://github.com/kyleGrealis"
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <Github size={17} />
            </a>
            <button
              type="button"
              className="icon-btn"
              onClick={toggle}
              aria-label={
                scheme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={scheme === "dark" ? "Light mode" : "Dark mode"}
            >
              {scheme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="page-content" tabIndex={-1}>
        {children}
      </main>

      <footer className="site-footer">
        <span>Kyle Grealis &copy; {new Date().getFullYear()}</span>
        <div className="footer-links">
          <a href="mailto:mail@kylegrealis.com">mail@kylegrealis.com</a>
          <a
            href="/static/files/KGrealis_cv.pdf"
            target="_blank"
            rel="noreferrer"
          >
            CV (PDF)
          </a>
          <a
            href="https://github.com/kyleGrealis"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
