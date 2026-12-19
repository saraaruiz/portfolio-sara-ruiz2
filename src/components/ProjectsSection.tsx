import { useState } from "react";
import { ExternalLink, Hand, MousePointer2, Play, X } from "lucide-react";

import AudiovisualPhone from "@/components/AudiovisualPhone";
import { usePreferences } from "@/context/PreferencesContext";

type Project = {
  title: string;
  subtitle: string;
  image: string;
  href: string;
  previewHref?: string;
  kind: "site" | "video" | "case" | "audiovisual";
  /** Enlace externo a la demo en video (se muestra como "Demo YouTube" en la ventana) */
  demoHref?: string;
  /** Botones propios para la ventana. Si existen, reemplazan a "Demo YouTube" y "Abrir página completa" */
  links?: { label: { es: string; en: string }; href: string }[];
  /** Clave para buscar las etiquetas de herramientas (por defecto, el título) */
  toolKey?: string;
};

const projects: Project[] = [
  {
    title: "DealDesk",
    subtitle: "Prototipo que revisa mensajes de un deal antes de enviarlos, para evitar errores de destinatario",
    image: "/Assets/Proyectos/dealdesk/cover.jpg",
    href: "https://dealdesk-case-study-presentation.pages.dev/#s1",
    previewHref: "https://dealdesk-case-study-presentation.pages.dev/#s1",
    kind: "case",
    links: [
      { label: { es: "Open home page", en: "Open home page" }, href: "https://deal-desk-app.pages.dev/" },
      {
        label: { es: "Open App", en: "Open App" },
        href: "https://www.figma.com/proto/RokG2Rdyf5rHfFl8SatgUm/DealDesk-Case-Study?node-id=173-2546&scaling=scale-down&content-scaling=fixed&starting-point-node-id=173%3A2529&show-proto-sidebar=1",
      },
    ],
  },
  {
    title: "Flowi",
    subtitle: "Demo de producto para comunidad UX/UI",
    image: "/Assets/Proyectos/CoverFlowi.webp",
    href: "/proyectos/flowi",
    previewHref: "/proyectos/flowi?embed=1",
    kind: "case",
    demoHref: "https://www.youtube.com/live/iIGyGMDSfbo?si=cZM6V9KHY8hUrlZu",
  },
  {
    title: "Selecto: antes y después",
    toolKey: "Selecto",
    subtitle: "Rediseño de un sitio de 2023: de no responsive a un flujo claro",
    image: "/Assets/Proyectos/selecto/cover.webp",
    href: "/proyectos/selecto",
    previewHref: "/proyectos/selecto?embed=1",
    kind: "case",
  },
  {
    title: "Verytel",
    subtitle: "Design system y 3 landing pages con tokens responsive",
    image: "/Assets/Proyectos/verytel/cover.webp",
    href: "/proyectos/verytel",
    previewHref: "/proyectos/verytel?embed=1",
    kind: "case",
  },
  {
    title: "Fuerza Interior",
    subtitle: "Plataforma de bienestar emocional con micro-habitos",
    image: "/Assets/Proyectos/CoverFuerzaInterior.webp",
    href: "https://fuerza-interior.pages.dev/",
    kind: "site",
  },
  {
    title: "Qypher",
    subtitle: "Brandbook 2026: voz, color, logotipo, tipografía, papelería y piezas gráficas",
    image: "/Assets/Proyectos/qypher/cover.jpg",
    href: "https://qypher-brandbook.pages.dev/",
    previewHref: "https://qypher-brandbook.pages.dev/",
    kind: "site",
  },
  {
    title: "Audiovisual",
    subtitle: "Contenido cinematografico para Instagram",
    image: "/Assets/Proyectos/CoverAudiovisual.jpg",
    href: "#projects",
    kind: "audiovisual",
  },
];

const toolLabelsByProject: Record<string, string[]> = {
  "Fuerza Interior": ["Miro", "Figma", "Maze"],
  // Los elementos que empiezan con "#" son rótulos de grupo, no etiquetas
  Selecto: ["#2023", "HTML", "CSS", "JavaScript", "React", "Java", "Spring Boot", "MySQL", "#2026", "Next.js", "Tailwind", "Framer Motion"],
  Flowi: ["UX Research", "UI Design", "PWA", "Demo YouTube"],
  Qypher: ["Brand identity", "Brandbook", "Tipografía", "Color"],
  Verytel: ["Figma", "Design system", "Tokens", "WCAG AA", "Auto Layout", "Dev Mode"],
  DealDesk: ["FigJam", "Figma", "Wireframes", "Prototipo"],
  Audiovisual: ["Higgsfield", "Google Flow", "Edición de video", "Instagram"],
};

export default function ProjectsSection() {
  const { language } = usePreferences();
  const isEnglish = language === "en";

  const localizedProjects = isEnglish
    ? projects.map((project) => ({
        ...project,
        title: project.toolKey === "Selecto" ? "Selecto: before and after" : project.title,
        subtitle:
          project.toolKey === "Selecto"
            ? "Redesign of a 2023 site: from non-responsive to a clear flow"
            : project.title === "DealDesk"
              ? "Prototype that reviews deal messages before they are sent, to prevent wrong-recipient mistakes"
            : project.title === "Qypher"
              ? "Brandbook 2026: voice, color, logo, typography, stationery and graphic pieces"
            : project.title === "Verytel"
              ? "Design system and 3 landing pages with responsive tokens"
              : project.title === "Fuerza Interior"
            ? "Emotional wellness platform with micro-habits"
            : project.title === "Flowi"
              ? "Product demo for a UX/UI community"
              : project.title === "Audiovisual"
                ? "Cinematic content for Instagram brands"
                : "Strategic landing page focused on conversion",
      }))
    : projects;

  const [active, setActive] = useState(0);
  const [projectModal, setProjectModal] = useState<{
    title: string;
    href: string;
    previewHref: string;
    kind: Project["kind"];
    demoHref?: string;
    links?: { label: string; href: string }[];
  } | null>(null);

  return (
    <section id="projects" className="scroll-mt-28 bg-[#0a0a0a] py-12 sm:py-14 md:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10 xl:px-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="section-title">
            {isEnglish ? "MY " : "MIS "}
            <span className="section-title-accent">{isEnglish ? "PROJECTS" : "PROYECTOS"}</span>
          </h2>
          <p className="section-lead mt-4 sm:mt-5">
            {isEnglish
              ? "Cases where strategy, UX, and detail come together."
              : "Casos donde estrategia, UX y detalle se encuentran."}
          </p>

          <div className="mt-4 inline-flex max-w-full items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] text-white/60 backdrop-blur-sm md:text-[11px]">
            <MousePointer2 size={12} className="hidden shrink-0 md:block" aria-hidden="true" />
            <Hand size={12} className="shrink-0 md:hidden" aria-hidden="true" />
            <span className="truncate">{isEnglish ? "Hover or tap to preview" : "Toca para explorar"}</span>
          </div>
        </div>

        <div className="lux-glass mt-9 grid h-auto w-full gap-3 overflow-hidden rounded-[22px] p-2 sm:mt-10 sm:rounded-[26px] md:mt-12 md:flex md:h-[520px] md:flex-row md:gap-4 md:rounded-[28px]">
          {localizedProjects.map((project, index) => {
            const isActive = active === index;
            const previewHref = project.previewHref ?? project.href;
            const projectToolLabels = toolLabelsByProject[project.toolKey ?? project.title] ?? [];

            return (
              <a
                key={project.title}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={(event) => {
                  event.preventDefault();
                  setActive(index);
                  setProjectModal({
                    title: project.title,
                    href: project.href,
                    previewHref,
                    kind: project.kind,
                    demoHref: project.demoHref,
                    links: project.links?.map((link) => ({ label: link.label[isEnglish ? "en" : "es"], href: link.href })),
                  });
                }}
                className={`lux-card group relative h-[300px] w-full overflow-hidden rounded-[20px] border border-white/10 transition-[flex,transform] duration-500 ease-out sm:h-[330px] sm:rounded-[22px] md:h-full md:rounded-[24px] ${
                  isActive ? "md:flex-[5]" : "md:flex-[1.6]"
                } framer-glow-sweep`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover transition-transform duration-500 ${
                    project.title === "Flowi" ? "object-center" : ""
                  } ${isActive ? "scale-[1.02]" : "md:scale-100 md:grayscale md:blur-[2.2px] md:brightness-[0.55]"}`}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/24 to-black/6" />
                {!isActive && <div className="absolute inset-0 hidden bg-black/22 md:block" aria-hidden="true" />}

                {project.kind === "case" && (
                  <div className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/88 backdrop-blur-md">
                    <Play size={12} fill="currentColor" />
                    {isEnglish ? "Case study" : "Case study"}
                  </div>
                )}

                <div
                  className={`absolute bottom-0 left-0 w-full p-2.5 transition-all duration-500 sm:p-3 md:p-4 ${
                    isActive ? "md:translate-y-0 md:opacity-100" : "md:translate-y-4 md:opacity-0"
                  } translate-y-0 opacity-100`}
                >
                  <div className="lux-glass-soft mx-auto w-full rounded-[18px] p-3 sm:p-3.5 md:w-[96.5%]">
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-white/60 sm:text-xs">
                        {project.kind === "case" ? "Case study" : isEnglish ? "Project" : "Proyecto"}
                      </p>
                      <h3 className="mt-1.5 text-[1.5rem] font-semibold leading-tight text-white sm:text-[1.7rem] md:text-[1.9rem]">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-[1.42] text-white/80 sm:text-[13px] md:text-sm">
                        {project.subtitle}
                      </p>

                      {projectToolLabels.length > 0 && (
                        <div className={`mt-2.5 flex flex-wrap items-center gap-1.5 overflow-hidden sm:gap-2 ${projectToolLabels.length > 8 ? "" : "max-h-[72px] md:max-h-none"}`}>
                          {projectToolLabels.map((tool) =>
                            tool.startsWith("#") ? (
                              <span key={tool} className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-white/55 first:ml-0 ml-1.5">
                                {tool.slice(1)}
                              </span>
                            ) : (
                            <span
                              key={tool}
                              className="inline-flex items-center rounded-full border border-white/16 bg-[linear-gradient(145deg,rgba(255,255,255,0.09)_0%,rgba(255,255,255,0.02)_100%)] px-2.5 py-1 text-[9.5px] font-medium tracking-[0.03em] text-white/82 backdrop-blur-md sm:px-3 sm:text-[10px]"
                              style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), 0 8px 20px rgba(0,0,0,0.2)" }}
                            >
                              {tool}
                            </span>
                            ),
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {!isActive && (
                  <p className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[16px] font-medium uppercase tracking-[0.2em] text-white/90 [writing-mode:vertical-rl] md:block">
                    {project.title}
                  </p>
                )}
              </a>
            );
          })}
        </div>
      </div>

      {projectModal && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/84 px-3 py-4 backdrop-blur-sm sm:px-6">
          <div className="flex max-h-[88svh] w-full max-w-5xl flex-col overflow-hidden rounded-[22px] border border-white/12 bg-[#090909] p-3 shadow-2xl sm:rounded-[28px] sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-3 sm:mb-4">
              <p className="min-w-0 truncate text-xs font-medium text-white/85 sm:text-sm">
                {projectModal.kind === "case" ? "Case study" : projectModal.kind === "audiovisual" ? "Audiovisual" : isEnglish ? "Project preview" : "Vista previa del proyecto"} · {projectModal.title}
              </p>
              <button
                onClick={() => setProjectModal(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/75 transition-colors hover:text-white"
                aria-label={isEnglish ? "Close preview" : "Cerrar vista previa"}
              >
                <X size={16} />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-hidden rounded-[18px] border border-white/10 bg-black sm:rounded-[20px]">
              {projectModal.kind === "audiovisual" ? (
                <div className="flex h-[74svh] w-full items-center justify-center bg-[radial-gradient(90%_70%_at_50%_0%,#2e1065_0%,#0a0a0a_70%)] sm:h-[78vh]">
                  <AudiovisualPhone />
                </div>
              ) : (
                <iframe
                  className="h-[56svh] w-full sm:h-[62svh]"
                  src={projectModal.previewHref}
                  title={`${projectModal.title}-preview`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              )}
            </div>

            <div className="mt-3 flex flex-col gap-2 sm:mt-4 sm:flex-row sm:justify-end sm:gap-3">
              {projectModal.links?.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-center text-xs font-semibold uppercase tracking-[0.1em] text-white/85 transition-colors hover:text-white"
                >
                  <ExternalLink size={13} />
                  {link.label}
                </a>
              ))}
              {projectModal.demoHref && !projectModal.links && (
                <a
                  href={projectModal.demoHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-center text-xs font-semibold uppercase tracking-[0.1em] text-white/85 transition-colors hover:text-white"
                >
                  <Play size={13} fill="currentColor" />
                  Demo YouTube
                </a>
              )}
              {projectModal.kind !== "audiovisual" && !projectModal.links && (
                <a
                  href={projectModal.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-center text-xs font-semibold uppercase tracking-[0.1em] text-white/85 transition-colors hover:text-white"
                >
                  <ExternalLink size={13} />
                  {projectModal.kind === "case" ? (isEnglish ? "Open full page" : "Abrir página completa") : isEnglish ? "Open in new tab" : "Abrir"}
                </a>
              )}
              <button
                onClick={() => setProjectModal(null)}
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-white/85 transition-colors hover:text-white"
              >
                {isEnglish ? "Close" : "Cerrar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
