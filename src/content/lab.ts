export type LabCategory = "Agents" | "Edge & Infra" | "Open Source";

export interface LabProject {
  id: string;
  title: string;
  category: LabCategory;
  status: string;
  summary: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  accentHue: string;
  preview?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    caption?: string;
  };
  links?: { label: string; href: string }[];
}

export const LAB_PROJECTS: LabProject[] = [
  {
    id: "grabby-talk-cleanup",
    title: "Grabby + talk-cleanup",
    category: "Open Source",
    status: "Daily Driver",
    summary:
      "Subscription-free local capture and talk post-production: native Linux (Wayland) & macOS screenshot/recording app paired with an agent-driven Whisper + FFmpeg cleanup skill.",
    architecture:
      "Replaces paid screenshot editors and cloud video subscriptions ($300+/yr) with two local-first tools. Grabby captures, annotates, and records MP4/GIF clips natively on Linux/Wayland (Tauri v2 + grim/slurp/wf-recorder + PipeWire mic picker) and macOS (SwiftPM + ScreenCaptureKit + AVCaptureSession). The companion talk-cleanup agent skill denoises speech via DeepFilterNet3, normalizes loudness, transcribes with OS-native Whisper (whisper-ctranslate2 on Linux, mlx-whisper on Apple Silicon), generates a zero-dependency interactive review.html A/B deck, and renders crossfaded final cuts with re-synced captions.",
    highlights: [
      "Dual native apps (Linux Tauri v2/Wayland + macOS SwiftPM menu-bar app) with zero Electron bloat",
      "Annotation suite (step badges, arrows, callouts, blur, spotlight, custom frame gradients) plus MP4/GIF recording",
      "Local agent post-production: DeepFilterNet3 denoising, interactive review.html A/B cut deck, and FFmpeg crossfade export",
      "Click 'Talk Cleanup Skill' below to download talk-cleanup.zip, unzip it, and place the talk-cleanup/ folder in your agent's skills directory (for example, ~/.gemini/config/skills/ for Gemini / Antigravity, or ~/.claude/skills/), then invoke /talk-cleanup <video>",
    ],
    stack: ["Rust", "Tauri v2", "Swift", "FFmpeg", "Whisper"],
    accentHue: "#a855f7",
    preview: {
      src: "/images/grabby-talk-cleanup.jpg",
      alt: "Grabby-annotated talk-cleanup interactive review deck showing edited video preview, cleaned vs. raw A/B audio players, and original source recording",
      width: 2000,
      height: 1062,
      caption:
        "Annotated with Grabby itself: the local talk-cleanup review.html deck generated from a Grabby screen recording.",
    },
    links: [
      { label: "Grabby on GitHub", href: "https://github.com/kyleGrealis/grabby" },
      {
        label: "Latest Release",
        href: "https://github.com/kyleGrealis/grabby/releases/latest",
      },
      {
        label: "Talk Cleanup Skill",
        href: "https://github.com/kyleGrealis/shared-agent-skills/releases/latest/download/talk-cleanup.zip",
      },
    ],
  },
  {
    id: "agy-bridge",
    title: "agy-bridge",
    category: "Agents",
    status: "Daily Driver",
    summary:
      "Multi-persona Slack & Discord agent daemon running headless on a Raspberry Pi 5 with isolated MCP tool profiles and edit-in-place streaming.",
    architecture:
      "Built as a persistent Node/TypeScript systemd service on NixOS (piMitters). Connects to Slack via Bolt Socket Mode for always-on personal/ops workflows and Discord for dedicated personas, sharing a fleet-synced working memory layer with strict per-channel MCP boundaries, pre-warmed worker sessions, and automated daily briefs.",
    highlights: [
      "Always-warm Slack Socket Mode and Discord sessions with live edit-in-place streaming",
      "Isolated MCP server profiles per persona so ops and personal tools stay scoped",
      "Two-tier memory synced across Slack, Linux, and macOS workstations",
    ],
    stack: ["TypeScript", "Slack Bolt", "MCP", "NixOS", "systemd"],
    accentHue: "#22b892",
  },
  {
    id: "brain-wiki",
    title: "brain-wiki & notes CLI",
    category: "Agents",
    status: "Daily Driver",
    summary:
      "Local-first Markdown knowledge graph and CLI toolkit that distills agent sessions, web clips, and reference manuals into a searchable second brain.",
    architecture:
      "Plain-text Markdown backed by git and a custom CLI suite (notes, todo, distill). Frontmatter powers an auto-generated index that agents query before touching the web, keeping context fast, auditable, and vendor-independent.",
    highlights: [
      "Zero-lock-in Markdown vault synced across CachyOS, NixOS, and macOS",
      "Index-first lookup workflow so agents read targeted summaries before deep pages",
      "Fast full-text search across personal notes, architecture docs, and indexed PDFs",
    ],
    stack: ["CLI", "Markdown", "Neovim", "Git", "Agent Skills"],
    accentHue: "#4f8cff",
  },
  {
    id: "r2-tracker",
    title: "r2-tracker",
    category: "Edge & Infra",
    status: "Edge Prod",
    summary:
      "Cloudflare Worker fronting public R2 Parquet buckets, logging 100k+ dataset downloads into D1 SQLite rollup tables at the edge.",
    architecture:
      "Intercepts requests on nascar.kylegrealis.com and nhanes.kylegrealis.com, streams objects straight from R2, and asynchronously writes download telemetry and rollup aggregates to D1 via ctx.waitUntil() so users see zero added latency.",
    highlights: [
      "103,000+ dataset downloads tracked with zero origin server load",
      "Pre-aggregated D1 rollup tables cut /stats reads to ~175 rows",
      "30-minute edge caching via caches.default plus live desktop bar widget",
    ],
    stack: ["Cloudflare Workers", "R2", "D1 SQLite", "TypeScript"],
    accentHue: "#f59e0b",
    links: [
      {
        label: "Live R2 Dashboard",
        href: "https://shiny.kylegrealis.com/r2-dashboard",
      },
    ],
  },
  {
    id: "declarative-fleet",
    title: "Declarative Fleet & pi5-tunnel",
    category: "Edge & Infra",
    status: "Running",
    summary:
      "Multi-node personal infrastructure spanning NixOS, CachyOS (Niri), and macOS, tied together with Tailscale and Cloudflare Tunnels.",
    architecture:
      "Three git repos (dotfiles, agent-configs, brain-wiki) keep every machine consistent. A headless Raspberry Pi 5 runs NixOS services behind Cloudflare Tunnel with per-subdomain Zero Trust Access policies and automated encrypted backups.",
    highlights: [
      "Clean subdomain isolation between global edge Workers and Pi tunnel services",
      "SSID-aware Tailscale exit-node autoswitching and custom desktop shell widgets",
      "Dual-key age-encrypted backups with zero-delete archive guarantees",
    ],
    stack: ["Linux", "Cloudflare Tunnel", "Zero Trust", "Tailscale",],
    accentHue: "#8b7cf6",
  },
  {
    id: "sumextras",
    title: "sumExtras",
    category: "Open Source",
    status: "CRAN",
    summary:
      "Cuts repetitive gtsummary formatting boilerplate down to a single extras() call with built-in themes and warn-and-continue resilience.",
    architecture:
      "Consolidates variable labeling, missing value cleanup, JAMA compact theming, and group header styling across both tbl_summary() and tbl_svysummary() tables, designed so tables still render even if an individual step warns.",
    highlights: [
      "One call to extras() replaces five or six formatting steps per script",
      "Works across both standard tbl_summary() and survey-weighted tbl_svysummary()",
      "Warn-and-continue architecture keeps table pipelines from crashing mid-render",
    ],
    stack: ["R", "CRAN", "gtsummary", "Clinical Tables"],
    accentHue: "#fb7185",
    links: [
      { label: "Documentation", href: "https://kylegrealis.com/sumExtras/" },
      { label: "GitHub", href: "https://github.com/kyleGrealis/sumExtras" },
    ],
  },
  {
    id: "frogger",
    title: "froggeR",
    category: "Open Source",
    status: "CRAN",
    summary:
      "Project scaffolding CLI with decoupled GitHub template delivery and built-in AGENTS.md + .agents/skills/ workflows for reproducible Quarto projects.",
    architecture:
      "Pulls live templates directly from frogger-templates on GitHub so template upgrades ship to CRAN users with zero CRAN release cycle. Every initialized project includes cross-tool agent rules (AGENTS.md, CLAUDE.md, GEMINI.md), modular workspace skills, global branding, and repo safety guardrails.",
    highlights: [
      "Decoupled GitHub template delivery (frogger-templates) with zero-release updates",
      "Ships 2-layer cross-tool AI agent scaffolding (AGENTS.md + .agents/skills/)",
      "Global brand/metadata config plus .gitignore guardrails (~4,800+ CRAN downloads/yr)",
    ],
    stack: ["R", "CRAN", "Quarto", "Manifest Engine", "Agent Skills"],
    accentHue: "#34d399",
    links: [
      { label: "Documentation", href: "https://kylegrealis.com/froggeR/" },
      { label: "GitHub", href: "https://github.com/kyleGrealis/froggeR" },
    ],
  },
  {
    id: "nhanesdata",
    title: "nhanesdata",
    category: "Open Source",
    status: "CRAN",
    summary:
      "Cloud-hosted access to 1999 to 2023 CDC NHANES datasets with pre-merged cycles, keyword search, and survey-design helpers.",
    architecture:
      "Solves unreliable CDC server timeouts and cryptic multi-cycle file names by serving pre-cleaned Parquet datasets from Cloudflare R2 behind r2-tracker, paired with term_search(), var_search(), and create_design() weighting helpers.",
    highlights: [
      "Pre-merged 1999 to 2023 datasets with consistent year tracking",
      "Hosted on Cloudflare R2 for fast, timeout-free reads",
      "Survey-aware create_design() handles non-contiguous CDC cycle weighting",
    ],
    stack: ["R", "CRAN", "Cloudflare R2", "Parquet", "Survey Design"],
    accentHue: "#38bdf8",
    links: [
      { label: "Documentation", href: "https://kylegrealis.com/nhanesdata/" },
      { label: "GitHub", href: "https://github.com/kyleGrealis/nhanesdata" },
    ],
  },
  {
    id: "nascar-data",
    title: "nascaR.data",
    category: "Open Source",
    status: "CRAN",
    summary:
      "Historical race results across NASCAR's Cup (1949+), NOAPS (1982+), and Truck (1995+) series delivered from Cloudflare R2.",
    architecture:
      "Curated with permission from DriverAverages.com and served as clean cloud-hosted datasets so users can explore driver, team, and manufacturer performance by race, season, or career without brittle scraping.",
    highlights: [
      "Covers Cup (1949 to present), NOAPS (1982+), and Trucks (1995+)",
      "Race-by-race, season, and career summaries ready out of the box",
      "Backed by Cloudflare R2 and D1 download telemetry via r2-tracker",
    ],
    stack: ["R", "CRAN", "Cloudflare R2", "Data Pipelines"],
    accentHue: "#f97316",
    links: [
      { label: "Documentation", href: "https://kylegrealis.com/nascaR.data/" },
      { label: "GitHub", href: "https://github.com/kyleGrealis/nascaR.data" },
    ],
  },
  {
    id: "rum",
    title: "rUM",
    category: "Open Source",
    status: "CRAN",
    summary:
      "Research project and manuscript-as-vignette scaffolding package from the University of Miami with a manifest-driven template engine.",
    architecture:
      "Generates ready-to-run Quarto and R Markdown analysis projects or full R packages with paper outlines as vignettes, backed by an offline-capable template cache and manifest engine.",
    highlights: [
      "Manifest-driven template engine with offline caching (rum_templates)",
      "Scaffolds analysis projects or package-based manuscripts with starter tables and figures",
      "Maintained on CRAN with 260+ automated tests and clean 0/0/0 checks",
    ],
    stack: ["R", "CRAN", "Quarto", "Manifest Engine", "Agent Skills"],
    accentHue: "#facc15",
    links: [
      { label: "GitHub", href: "https://github.com/RaymondBalise/rUM" },
    ],
  },
  {
    id: "tidyredcap",
    title: "tidyREDCap",
    category: "Open Source",
    status: "CRAN",
    summary:
      "Streamlines importing and tidying REDCap clinical data exports into labeled, analysis-ready tibbles with permission-aware instrument imports.",
    architecture:
      "Co-maintained CRAN package handling REDCap API imports, restricted-form permission checks, and labelVector/vctrs metadata preservation so exported study instruments land cleanly in tidy data frames.",
    highlights: [
      "Permission-aware import_instruments() and check_permissions() workflows",
      "Preserves REDCap field labels cleanly via labelVector and vctrs",
      "Actively maintained on CRAN for multi-site clinical research pipelines",
    ],
    stack: ["R", "CRAN", "REDCap API", "vctrs"],
    accentHue: "#c084fc",
    links: [
      { label: "GitHub", href: "https://github.com/RaymondBalise/tidyREDCap" },
    ],
  },
];

export interface TalkItem {
  id: string;
  title: string;
  event: string;
  date: string;
  summary: string;
  image: string;
  slidesUrl: string;
}

export const TALKS: TalkItem[] = [
  {
    id: "sumextras-rmed2026",
    title: "sumExtras: Streamlining Table Workflows",
    event: "R/Medicine 2026",
    date: "May 8, 2026",
    summary:
      "Design philosophy and live walkthrough of reducing repetitive gtsummary formatting boilerplate down to a single resilient helper call.",
    image: "/static/images/sumExtras-slides.png",
    slidesUrl: "https://slides.kylegrealis.com/sumExtras",
  },
  {
    id: "nhanesdata-rmed2026",
    title: "nhanesdata: Cloud-Backed Survey Pipelines",
    event: "R/Medicine 2026",
    date: "May 7, 2026",
    summary:
      "Eliminating CDC server timeouts and cycle-naming friction by pairing pre-merged cloud Parquet storage with clean survey-design helpers.",
    image: "/static/images/nhanesdata-slides.png",
    slidesUrl: "https://slides.kylegrealis.com/nhanesdata",
  },
];
