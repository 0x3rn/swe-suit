import type { ComponentType } from "react";
import {
  Accessibility,
  Activity,
  ArrowLeftRight,
  Binary,
  Box,
  Braces,
  Cloud,
  Compass,
  Cpu,
  Database,
  FileCode2,
  FolderTree,
  Gauge,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  LayoutGrid,
  Map as MapIcon,
  Network,
  Package,
  SearchCheck,
  Server,
  ServerCog,
  ShieldCheck,
  Sigma,
  Smartphone,
  TableProperties,
  Terminal,
  Webhook,
  Workflow,
  Wrench,
} from "lucide-react";

export type TechBrandKey =
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "nodejs"
  | "express"
  | "nestjs"
  | "python"
  | "fastapi"
  | "django"
  | "php"
  | "laravel"
  | "java"
  | "spring"
  | "csharp"
  | "aspnet"
  | "go"
  | "ruby"
  | "rails"
  | "sql"
  | "postgresql"
  | "sqlite"
  | "mysql"
  | "mongodb"
  | "redis"
  | "prisma"
  | "supabase"
  | "firebase";

export type LucideTopicKey =
  | "map"
  | "cpu"
  | "binary"
  | "terminal"
  | "package"
  | "globe"
  | "git"
  | "dsa"
  | "network"
  | "braces"
  | "wrench"
  | "security"
  | "performance"
  | "math"
  | "capstone"
  | "webapi"
  | "a11y"
  | "state"
  | "architecture"
  | "design"
  | "backend"
  | "database"
  | "orm"
  | "distributed"
  | "search"
  | "ops"
  | "container"
  | "cloud"
  | "mobile"
  | "ai"
  | "compass";

export type ModuleIconSpec =
  | { kind: "brand"; key: TechBrandKey }
  | { kind: "topic"; key: LucideTopicKey };

const EXACT_SLUG_MAP: Record<string, ModuleIconSpec> = {
  // 00 — Foundations
  "00-foundations-curriculum-map": { kind: "topic", key: "map" },
  "01-computer-and-operating-system-fundamentals": { kind: "topic", key: "cpu" },
  "02-computer-science-fundamentals": { kind: "topic", key: "binary" },
  "03-command-line-and-shell": { kind: "topic", key: "terminal" },
  "04-package-managers-and-dependency-management": { kind: "topic", key: "package" },
  "05-how-the-web-works": { kind: "topic", key: "globe" },
  "06-git-and-github": { kind: "topic", key: "git" },
  "07-data-structures-and-algorithms": { kind: "topic", key: "dsa" },
  "08-networking-processes-and-resource-reasoning": { kind: "topic", key: "network" },
  "09-programming-models-data-representation-and-problem-solving": { kind: "topic", key: "braces" },
  "10-development-environments-reproducibility-and-tooling": { kind: "topic", key: "wrench" },
  "11-security-privacy-and-threat-foundations": { kind: "topic", key: "security" },
  "12-performance-complexity-and-capacity-reasoning": { kind: "topic", key: "performance" },
  "13-engineering-mathematics-testing-and-technical-communication": { kind: "topic", key: "math" },
  "14-foundations-capstone": { kind: "topic", key: "capstone" },

  // 01 — Frontend
  "01-html": { kind: "brand", key: "html" },
  "02-css": { kind: "brand", key: "css" },
  "03-javascript": { kind: "brand", key: "javascript" },
  "04-typescript": { kind: "brand", key: "typescript" },
  "05-react": { kind: "brand", key: "react" },
  "06-next-js": { kind: "brand", key: "nextjs" },
  "07-tailwind-css": { kind: "brand", key: "tailwind" },
  "08-browser-and-web-apis": { kind: "topic", key: "webapi" },
  "09-accessibility-a11y": { kind: "topic", key: "a11y" },
  "10-frontend-state-and-data-management": { kind: "topic", key: "state" },
  "11-frontend-performance": { kind: "topic", key: "performance" },
  "12-frontend-architecture-and-tooling": { kind: "topic", key: "architecture" },
  "13-ui-ux-and-interface-design-for-developers": { kind: "topic", key: "design" },

  // 02 — Backend
  "00-backend-architecture-and-ecosystem-selection-map": { kind: "topic", key: "map" },
  "01-backend-fundamentals": { kind: "topic", key: "backend" },
  "02-node-js": { kind: "brand", key: "nodejs" },
  "03-express-js": { kind: "brand", key: "express" },
  "04-nestjs": { kind: "brand", key: "nestjs" },
  "05-python": { kind: "brand", key: "python" },
  "06-fastapi": { kind: "brand", key: "fastapi" },
  "07-django": { kind: "brand", key: "django" },
  "08-php": { kind: "brand", key: "php" },
  "09-laravel": { kind: "brand", key: "laravel" },
  "10-java": { kind: "brand", key: "java" },
  "11-spring-boot": { kind: "brand", key: "spring" },
  "12-csharp": { kind: "brand", key: "csharp" },
  "13-aspdotnet-core": { kind: "brand", key: "aspnet" },
  "14-go": { kind: "brand", key: "go" },
  "15-ruby": { kind: "brand", key: "ruby" },
  "16-ruby-on-rails": { kind: "brand", key: "rails" },
  "17-polyglot-backend-comparison-and-capstone-node-nestjs-python-php-java-csharp-go-and-rails": {
    kind: "topic",
    key: "capstone",
  },

  // 03 — Databases & Data
  "00-database-and-data-architecture-curriculum-map": { kind: "topic", key: "map" },
  "01-database-fundamentals-and-data-modeling": { kind: "topic", key: "database" },
  "02-sql": { kind: "brand", key: "sql" },
  "03-postgresql": { kind: "brand", key: "postgresql" },
  "04-sqlite": { kind: "brand", key: "sqlite" },
  "05-mysql-and-mariadb": { kind: "brand", key: "mysql" },
  "06-mongodb": { kind: "brand", key: "mongodb" },
  "07-redis": { kind: "brand", key: "redis" },
  "08-orms-query-builders-and-migrations": { kind: "topic", key: "orm" },
  "09-prisma-orm": { kind: "brand", key: "prisma" },
  "10-supabase": { kind: "brand", key: "supabase" },
  "11-firebase-and-cloud-firestore": { kind: "brand", key: "firebase" },
  "12-data-security-backups-recovery-and-governance": { kind: "topic", key: "security" },
  "13-distributed-data-analytics-and-event-stores": { kind: "topic", key: "distributed" },
  "14-search-engines-and-retrieval-systems": { kind: "topic", key: "search" },
  "15-data-architecture-capacity-planning-and-operations": { kind: "topic", key: "ops" },
  "16-production-data-capstone": { kind: "topic", key: "capstone" },
};

export function resolveModuleIconSpec(slug: string, title = ""): ModuleIconSpec {
  const exact = EXACT_SLUG_MAP[slug];
  if (exact) return exact;

  const s = `${slug} ${title}`.toLowerCase();
  if (s.includes("capstone")) return { kind: "topic", key: "capstone" };
  if (s.includes("curriculum-map") || s.includes("-map")) return { kind: "topic", key: "map" };
  if (s.includes("security") || s.includes("auth") || s.includes("pentest") || s.includes("cryptograph")) {
    return { kind: "topic", key: "security" };
  }
  if (s.includes("git")) return { kind: "topic", key: "git" };
  if (s.includes("terminal") || s.includes("shell") || s.includes("linux")) return { kind: "topic", key: "terminal" };
  if (s.includes("docker") || s.includes("kubernetes") || s.includes("container")) {
    return { kind: "topic", key: "container" };
  }
  if (s.includes("cloud") || s.includes("aws") || s.includes("azure") || s.includes("gcp") || s.includes("serverless")) {
    return { kind: "topic", key: "cloud" };
  }
  if (s.includes("mobile") || s.includes("android") || s.includes("ios") || s.includes("swift") || s.includes("kotlin") || s.includes("flutter")) {
    return { kind: "topic", key: "mobile" };
  }
  if (s.includes("ai") || s.includes("rag") || s.includes("pytorch") || s.includes("machine-learning") || s.includes("llm") || s.includes("mcp")) {
    return { kind: "topic", key: "ai" };
  }
  if (s.includes("python")) return { kind: "brand", key: "python" };
  if (s.includes("sql")) return { kind: "brand", key: "sql" };
  if (s.includes("typescript")) return { kind: "brand", key: "typescript" };
  if (s.includes("react")) return { kind: "brand", key: "react" };
  if (s.includes("api") || s.includes("graphql") || s.includes("grpc") || s.includes("websocket") || s.includes("rest")) {
    return { kind: "topic", key: "webapi" };
  }
  if (s.includes("performance") || s.includes("observability") || s.includes("monitoring")) {
    return { kind: "topic", key: "performance" };
  }
  if (s.includes("network")) return { kind: "topic", key: "network" };
  if (s.includes("database") || s.includes("data")) return { kind: "topic", key: "database" };
  return { kind: "topic", key: "compass" };
}

const TOPIC_ICONS: Record<LucideTopicKey, ComponentType<{ className?: string }>> = {
  map: MapIcon,
  cpu: Cpu,
  binary: Binary,
  terminal: Terminal,
  package: Package,
  globe: Globe,
  git: GitBranch,
  dsa: Network,
  network: Server,
  braces: Braces,
  wrench: Wrench,
  security: ShieldCheck,
  performance: Gauge,
  math: Sigma,
  capstone: Layers,
  webapi: Webhook,
  a11y: Accessibility,
  state: Workflow,
  architecture: FolderTree,
  design: LayoutGrid,
  backend: ServerCog,
  database: TableProperties,
  orm: ArrowLeftRight,
  distributed: HardDrive,
  search: SearchCheck,
  ops: Activity,
  container: Box,
  cloud: Cloud,
  mobile: Smartphone,
  ai: Cpu,
  compass: Compass,
};

function BrandSvg({ brand }: { brand: TechBrandKey }) {
  switch (brand) {
    case "html":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3z" fill="#e34f26" />
          <path d="M12 4.3v15.4l5.2-1.4L18.4 4.3H12z" fill="#ef652a" />
          <path d="M7.2 7.5h9.6l-.3 2.3H9.7l.2 2.2h6.4l-.6 5.3-3.7 1-3.7-1-.3-2.6h2.2l.1 1 1.7.5 1.7-.5.2-2.1H7.7L7.2 7.5z" fill="#fff" />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3z" fill="#1572b6" />
          <path d="M12 4.3v15.4l5.2-1.4L18.4 4.3H12z" fill="#33a9dc" />
          <path d="M7.2 7.5h9.6l-.3 2.2h-4.4l4.1 1.7-.6 5.9-3.6 1-3.7-1-.2-2.5h2.1l.1.9 1.7.5 1.6-.4.2-2.2H7.9l.2-2.1h4.1L7.5 9.6 7.2 7.5z" fill="#fff" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#f7df1e" />
          <text x="12.5" y="18.2" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif" fill="#171614">
            JS
          </text>
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#3178c6" />
          <text x="12.5" y="18.2" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif" fill="#ffffff">
            TS
          </text>
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#087ea4" />
          <g fill="none" stroke="#087ea4" strokeWidth="1.5">
            <ellipse cx="12" cy="12" rx="9.2" ry="3.7" />
            <ellipse cx="12" cy="12" rx="9.2" ry="3.7" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.2" ry="3.7" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#171614" />
          <path d="M8.5 16.5V7.5l8.8 11.4" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M15.5 7.5v5.5" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <path
            d="M12 6.5c-2.6 0-4.2 1.3-4.9 3.9 1-1.3 2.1-1.8 3.5-1.5.7.2 1.3.7 1.9 1.3 1 1 2.2 2.2 4.5 2.2 2.6 0 4.2-1.3 4.9-3.9-1 1.3-2.1 1.8-3.5 1.5-.7-.2-1.3-.7-1.9-1.3-1-1-2.2-2.2-4.5-2.2zm-4.9 6.2c-2.6 0-4.2 1.3-4.9 3.9 1-1.3 2.1-1.8 3.5-1.5.7.2 1.3.7 1.9 1.3 1 1 2.2 2.2 4.5 2.2 2.6 0 4.2-1.3 4.9-3.9-1 1.3-2.1 1.8-3.5 1.5-.7-.2-1.3-.7-1.9-1.3-1-1-2.2-2.2-4.5-2.2z"
            fill="#0284c7"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <polygon points="12,2.2 20.5,7.1 20.5,16.9 12,21.8 3.5,16.9 3.5,7.1" fill="#339933" />
          <text x="12" y="15.2" textAnchor="middle" fontSize="8.8" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif" fill="#ffffff">
            JS
          </text>
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#171614" />
          <text x="12" y="15.6" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="ui-monospace, monospace" fill="#ffffff">
            ex
          </text>
        </svg>
      );
    case "nestjs":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <path d="M4.5 4.5L9 7.8C10.5 7 13.5 7 15 7.8l4.5-3.3-.6 6.2c1.2 1.7 1.3 4.5-.7 6.8-1.8 2-4.2 3-6.2 3s-4.4-1-6.2-3c-2-2.3-1.9-5.1-.7-6.8l-.6-6.2z" fill="#e0234e" />
          <path d="M9 12.5l3 2.5 3-2.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <path d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5v1.6h3.2v.6H6.9S4.5 6.4 4.5 9.7s2.1 3.3 2.1 3.3h1.3v-1.8s-.1-2.1 2.1-2.1h3.6s2 .1 2-1.9V4.9S15.9 3 11.9 3zm-1.6 1.2a.7.7 0 110 1.4.7.7 0 010-1.4z" fill="#3776ab" />
          <path d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5v-1.6H12v-.6h5.1s2.4.3 2.4-3-2.1-3.3-2.1-3.3h-1.3v1.8s.1 2.1-2.1 2.1h-3.6s-2-.1-2 1.9v2.3s-.3 1.9 3.7 1.9zm1.6-1.2a.7.7 0 110-1.4.7.7 0 010 1.4z" fill="#eab308" />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#059669" />
          <path d="M12.8 5.8L7.5 13h4.2l-.6 5.2 5.4-7.2h-4.2l.5-5.2z" fill="#ffffff" />
        </svg>
      );
    case "django":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#092e20" />
          <text x="12" y="16" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily="Georgia, serif" fill="#ffffff">
            dj
          </text>
        </svg>
      );
    case "php":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="11" ry="7.2" fill="#4f5b93" />
          <text x="12" y="14.7" textAnchor="middle" fontSize="8.2" fontWeight="800" fontStyle="italic" fontFamily="ui-sans-serif, system-ui, sans-serif" fill="#ffffff">
            php
          </text>
        </svg>
      );
    case "laravel":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <path d="M4.5 6.8l3.5-2 3.5 2v6.6l4-2.3 3.5 2v4.6l-7.5 4.3-7-4V6.8z" fill="none" stroke="#ff2d20" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M4.5 6.8L8 8.8l3.5-2M8 8.8v6.6l7.5 4.3M15.5 13.4l3.5-2" fill="none" stroke="#ff2d20" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <path d="M9.5 4.2c1.2 1.1-.8 2 .3 3.3M13 3.5c1.4 1.3-1 2.4.4 3.8" stroke="#ea2d2e" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M5.5 10.5h10.2v4.2a4.8 4.8 0 01-4.8 4.8h-.6a4.8 4.8 0 01-4.8-4.8v-4.2z" fill="#007396" />
          <path d="M15.7 11.4h1.6a2.1 2.1 0 010 4.2h-1.6" stroke="#007396" strokeWidth="1.6" fill="none" />
          <path d="M5 20.6h11.6" stroke="#ea2d2e" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "spring":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#6db33f" />
          <path d="M16.6 7.4c-.3 1.4-1.5 2.4-2.9 2.7-2.6.6-5.2 2-6.1 4.6a5.4 5.4 0 006.9 1.6c2.6-1.3 3.5-4.7 2.1-8.9z" fill="#ffffff" />
          <path d="M7.8 16.5c1.8-1.9 4.2-3.4 7-4.5" stroke="#6db33f" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case "csharp":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <polygon points="12,2.2 20.5,7.1 20.5,16.9 12,21.8 3.5,16.9 3.5,7.1" fill="#512bd4" />
          <text x="12" y="15.4" textAnchor="middle" fontSize="9.6" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif" fill="#ffffff">
            C#
          </text>
        </svg>
      );
    case "aspnet":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#512bd4" />
          <text x="12" y="15.2" textAnchor="middle" fontSize="8.2" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif" fill="#ffffff">
            .NET
          </text>
        </svg>
      );
    case "go":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#00add8" />
          <text x="12" y="15.8" textAnchor="middle" fontSize="11.2" fontWeight="800" fontStyle="italic" fontFamily="ui-sans-serif, system-ui, sans-serif" fill="#ffffff">
            Go
          </text>
        </svg>
      );
    case "ruby":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <polygon points="7,4.5 17,4.5 21,9.5 12,20 3,9.5" fill="#cc342d" />
          <polygon points="7,4.5 17,4.5 15,9.5 9,9.5" fill="#e6534b" />
          <path d="M3 9.5h18M9 9.5l3 10.5M15 9.5L12 20" stroke="#ffffff" strokeWidth="0.9" strokeOpacity="0.55" fill="none" />
        </svg>
      );
    case "rails":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#b91c1c" />
          <path d="M6.5 18.5C7 10.5 12 7 17.5 7.5M11 18.5c.3-5.2 3-7.5 6.5-7.8" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "sql":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#1e3a5f" />
          <text x="12" y="15.3" textAnchor="middle" fontSize="8.6" fontWeight="800" fontFamily="ui-monospace, monospace" fill="#ffffff">
            SQL
          </text>
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <ellipse cx="12" cy="7" rx="7.5" ry="3.2" fill="#336791" />
          <path d="M4.5 7v5c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2V7" fill="none" stroke="#336791" strokeWidth="1.8" />
          <path d="M4.5 12v5c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2v-5" fill="none" stroke="#336791" strokeWidth="1.8" />
          <text x="12" y="14.2" textAnchor="middle" fontSize="6.5" fontWeight="800" fontFamily="ui-sans-serif, sans-serif" fill="#336791">
            PG
          </text>
        </svg>
      );
    case "sqlite":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <rect x="4" y="3.5" width="16" height="17" rx="3" fill="#0f80cc" />
          <path d="M16 6.5c-4.5 1.2-7.5 4.6-8.2 10.5 2-2.2 4.3-3.5 6.8-3.8-.5-2.3.1-4.5 1.4-6.7z" fill="#ffffff" />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#00618a" />
          <path d="M5.5 15.5c2.5-3 6-4.5 9.5-3.5 1.8.5 3 1.8 3.5 3.5-2-.8-3.7-1.1-5.5-.8-2.6.4-4.7 1.3-7.5.8z" fill="#f29111" />
          <text x="12" y="10.2" textAnchor="middle" fontSize="6.5" fontWeight="800" fontFamily="ui-sans-serif, sans-serif" fill="#ffffff">
            SQL
          </text>
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <path d="M12 3.2c2.9 3 4.8 6.4 4.8 9.6 0 3.2-1.8 5.8-4.1 6.9l-.7 1.5-.7-1.5c-2.3-1.1-4.1-3.7-4.1-6.9 0-3.2 1.9-6.6 4.8-9.6z" fill="#13aa52" />
          <path d="M12 5.2v14.2" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "redis":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <polygon points="12,13.5 20,17 12,20.5 4,17" fill="#991b1b" />
          <polygon points="12,9.8 20,13.3 12,16.8 4,13.3" fill="#dc2626" />
          <polygon points="12,6 20,9.5 12,13 4,9.5" fill="#ef4444" />
          <circle cx="12" cy="9.4" r="1.4" fill="#ffffff" />
        </svg>
      );
    case "prisma":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <path d="M12.6 3.2L4.8 16.5l8.1 4.2 6.3-2.5-6.6-15z" fill="none" stroke="#171614" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M12.6 3.2l.3 17.5" stroke="#171614" strokeWidth="1.6" />
        </svg>
      );
    case "supabase":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <path d="M13.3 3.4L5.6 13.6h6.2l-.9 7L18.4 10.4h-6.1l1-7z" fill="#16a34a" />
        </svg>
      );
    case "firebase":
      return (
        <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
          <path d="M5.8 17.6L8 4.2l3.8 6.8L16.3 7l1.9 10.6L12 21l-6.2-3.4z" fill="#f59e0b" />
          <path d="M12 21l6.2-3.4L16.3 7 12 13.4V21z" fill="#d97706" />
        </svg>
      );
  }
}

export function ModuleIcon({
  slug,
  title = "",
  size = "md",
}: {
  slug: string;
  title?: string;
  size?: "sm" | "md";
}) {
  const spec = resolveModuleIconSpec(slug, title);
  const boxClass =
    size === "sm"
      ? "w-7 h-7 rounded-[6px] p-1 border border-[var(--neutral-200)] bg-[var(--neutral-50)] shrink-0 inline-flex items-center justify-center"
      : "w-9 h-9 rounded-[8px] p-1.5 border border-[var(--neutral-200)] bg-[var(--neutral-50)] shrink-0 inline-flex items-center justify-center";

  if (spec.kind === "brand") {
    return (
      <span className={boxClass} aria-hidden="true">
        <BrandSvg brand={spec.key} />
      </span>
    );
  }

  const IconComponent = TOPIC_ICONS[spec.key] ?? FileCode2;
  const iconClass = size === "sm" ? "w-4 h-4 text-[var(--accent-600)]" : "w-5 h-5 text-[var(--accent-600)]";
  return (
    <span className={boxClass} aria-hidden="true">
      <IconComponent className={iconClass} />
    </span>
  );
}

export { Database };
