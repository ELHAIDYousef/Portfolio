import { TechIcon } from "@/lib/techIcons";
import type { Project } from "@/data/content";

/** Window frame used on every featured card: screenshot if any, terminal otherwise. */
export function ProjectCover({ project }: { project: Project }) {
  const repo = project.links[0]?.url.split("/").pop()?.split("?")[0] || project.id;
  const flow = project.flow?.split("→").map((step) => step.trim()).filter(Boolean) ?? [];

  return (
    <div className="aspect-video w-full overflow-hidden border-b border-border/50 bg-black flex flex-col">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-zinc-900 px-3 py-2 shrink-0">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate font-mono text-xs text-zinc-400">~/{repo}</span>
      </div>

      <div className="relative flex-1 min-h-0">
        {project.image ? (
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            width={640}
            height={360}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 text-center">
            <div className="flex gap-4">
              {project.stack.slice(0, 4).map((tech) => (
                <TechIcon key={tech} name={tech} className="h-8 w-8" />
              ))}
            </div>
            {project.tagline && (
              <p className="font-mono text-sm text-[#44FE54]">&gt; {project.tagline}</p>
            )}
            {flow.length > 0 && (
              <p className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1 text-[11px] text-zinc-300">
                {flow.map((step, i) => (
                  <span key={step} className="inline-flex items-center gap-1">
                    {i > 0 && <span aria-hidden="true" className="text-[#44FE54]">→</span>}
                    <span className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5">{step}</span>
                  </span>
                ))}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
