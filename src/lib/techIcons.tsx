import type { CSSProperties, ComponentType } from "react";
import { Code2, Database, KeyRound, SquareTerminal } from "lucide-react";
import { FaJava, FaAws } from "react-icons/fa";
import {
  SiAngular, SiApachekafka, SiClaude, SiCplusplus, SiCss, SiDeepseek, SiDocker,
  SiFastapi, SiFlask, SiGit, SiGithubactions, SiGrafana, SiHtml5, SiJavascript,
  SiJsonwebtokens, SiJunit5, SiKeycloak, SiLaravel, SiLinux, SiMongodb, SiMysql,
  SiNextdotjs, SiNginx, SiOpencv, SiPhp, SiPostgresql, SiPrometheus, SiPython,
  SiReact, SiSonatype, SiSpring, SiSpringboot, SiSpringsecurity, SiSqlite,
  SiTailwindcss, SiTypescript,
} from "react-icons/si";

export type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

interface Tech {
  icon: IconComponent;
  /** Brand color, shown on hover. */
  color: string;
}

const spring: Tech = { icon: SiSpring, color: "#6DB33F" };
const jwt: Tech = { icon: SiJsonwebtokens, color: "#F5F5F5" };
const oauth: Tech = { icon: KeyRound, color: "#44FE54" };

const TECH: Record<string, Tech> = {
  java: { icon: FaJava, color: "#ED8B00" },
  python: { icon: SiPython, color: "#3776AB" },
  javascript: { icon: SiJavascript, color: "#F7DF1E" },
  typescript: { icon: SiTypescript, color: "#3178C6" },
  php: { icon: SiPhp, color: "#777BB4" },
  "c/c++": { icon: SiCplusplus, color: "#00599C" },
  "spring boot": { icon: SiSpringboot, color: "#6DB33F" },
  "spring cloud": spring,
  "spring ai": spring,
  "spring cloud stream": spring,
  "spring security": { icon: SiSpringsecurity, color: "#6DB33F" },
  fastapi: { icon: SiFastapi, color: "#009688" },
  flask: { icon: SiFlask, color: "#F5F5F5" },
  laravel: { icon: SiLaravel, color: "#FF2D20" },
  kafka: { icon: SiApachekafka, color: "#F5F5F5" },
  junit: { icon: SiJunit5, color: "#25A162" },
  jwt,
  "jwt/oauth2": jwt,
  oauth2: oauth,
  oidc: oauth,
  keycloak: { icon: SiKeycloak, color: "#00B8E3" },
  react: { icon: SiReact, color: "#61DAFB" },
  angular: { icon: SiAngular, color: "#DD0031" },
  "next.js": { icon: SiNextdotjs, color: "#FFFFFF" },
  "tailwind css": { icon: SiTailwindcss, color: "#06B6D4" },
  html: { icon: SiHtml5, color: "#E34F26" },
  css: { icon: SiCss, color: "#1572B6" },
  sql: { icon: Database, color: "#44FE54" },
  postgresql: { icon: SiPostgresql, color: "#4169E1" },
  mysql: { icon: SiMysql, color: "#4479A1" },
  sqlite: { icon: SiSqlite, color: "#44A8DC" },
  mongodb: { icon: SiMongodb, color: "#47A248" },
  docker: { icon: SiDocker, color: "#2496ED" },
  aws: { icon: FaAws, color: "#FF9900" },
  linux: { icon: SiLinux, color: "#FCC624" },
  git: { icon: SiGit, color: "#F05032" },
  "github actions": { icon: SiGithubactions, color: "#2088FF" },
  nginx: { icon: SiNginx, color: "#009639" },
  prometheus: { icon: SiPrometheus, color: "#E6522C" },
  grafana: { icon: SiGrafana, color: "#F46800" },
  nexus: { icon: SiSonatype, color: "#5FA8D3" },
  opencv: { icon: SiOpencv, color: "#5C3EE8" },
  "claude code": { icon: SiClaude, color: "#D97757" },
  opencode: { icon: SquareTerminal, color: "#44FE54" },
  deepseek: { icon: SiDeepseek, color: "#4D6BFE" },
};

const FALLBACK: Tech = { icon: Code2, color: "#44FE54" };

function lookup(name: string): Tech {
  return TECH[name.trim().toLowerCase()] ?? FALLBACK;
}

/** Icon component for a technology name (fallback: a generic code icon). */
export function techIcon(name: string): IconComponent {
  return lookup(name).icon;
}

/**
 * Monochrome light-grey icon that takes its brand color when an ancestor
 * with the `group` class is hovered.
 */
export function TechIcon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const { icon: Icon, color } = lookup(name);
  return (
    <span
      aria-hidden="true"
      style={{ "--brand": color } as CSSProperties}
      className="inline-flex text-zinc-300 transition-colors group-hover:text-[var(--brand)]"
    >
      <Icon className={className} aria-hidden />
    </span>
  );
}
