import { useEffect, useId, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { LabProject } from "../content/lab";

interface LabDialogProps {
  project: LabProject | null;
  onClose: () => void;
}

let cachedDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedDisplayTransition !== undefined) return cachedDisplayTransition;
  if (
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  cachedDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return cachedDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return Boolean(
    window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay()
  );
}

export function LabDialog({ project, onClose }: LabDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.removeAttribute("data-closing");
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const closeAnimated = async () => {
      if (!dialog.open) return;
      if (!supportsTopLayerExit()) {
        dialog.setAttribute("data-closing", "");
        const animations = dialog.getAnimations({ subtree: true });
        if (animations.length > 0) {
          await Promise.race([
            Promise.allSettled(animations.map((a) => a.finished)),
            new Promise((r) => setTimeout(r, 600)),
          ]);
        }
        if (!dialog.hasAttribute("data-closing")) return;
        dialog.removeAttribute("data-closing");
      }
      dialog.close();
    };

    const onCancel = (event: Event) => {
      event.preventDefault();
      void closeAnimated();
    };

    const onCloseEvent = () => {
      onClose();
    };

    // Light-dismiss fallback for browsers without closedby="any" (e.g. Safari)
    const onBackdropClick = (event: MouseEvent) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        void closeAnimated();
      }
    };

    dialog.addEventListener("cancel", onCancel);
    dialog.addEventListener("close", onCloseEvent);
    dialog.addEventListener("click", onBackdropClick);

    return () => {
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("close", onCloseEvent);
      dialog.removeEventListener("click", onBackdropClick);
    };
  }, [onClose]);

  const handleCloseButton = async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 600)),
        ]);
      }
      dialog.removeAttribute("data-closing");
    }
    dialog.close();
  };

  return (
    <dialog
      ref={dialogRef}
      className="lab-dialog"
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
    >
      {project && (
        <div className="dialog-body">
          <div className="dialog-top">
            <div className="dialog-badges">
              <span className="status-pill">
                <span
                  className="status-dot"
                  style={{ backgroundColor: project.accentHue }}
                />
                {project.status}
              </span>
              <span className="category-tag">{project.category}</span>
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={() => void handleCloseButton()}
              aria-label="Close details"
            >
              <X size={17} />
            </button>
          </div>

          <h2 id={titleId} className="dialog-title">
            {project.title}
          </h2>
          <p className="dialog-summary">{project.summary}</p>

          {project.preview && (
            <figure className="dialog-preview">
              <img
                src={project.preview.src}
                alt={project.preview.alt}
                width={project.preview.width}
                height={project.preview.height}
                decoding="async"
              />
              {project.preview.caption && (
                <figcaption>{project.preview.caption}</figcaption>
              )}
            </figure>
          )}

          <div className="dialog-section">
            <h3>How it works</h3>
            <p>{project.architecture}</p>
          </div>

          <div className="dialog-section">
            <h3>Key pieces</h3>
            <ul className="dialog-list">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="stack-row">
            {project.stack.map((tech) => (
              <span key={tech} className="stack-chip">
                {tech}
              </span>
            ))}
          </div>

          {project.links && project.links.length > 0 && (
            <div className="dialog-actions">
              {project.links.map((link) => {
                const isDownload = link.href.endsWith(".zip");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target={isDownload ? undefined : "_blank"}
                    rel={isDownload ? undefined : "noreferrer"}
                    download={isDownload || undefined}
                    className="pill-btn primary"
                  >
                    {link.label}
                    <ArrowUpRight size={16} />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
