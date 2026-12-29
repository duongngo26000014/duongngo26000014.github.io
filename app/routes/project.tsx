import { Link, useParams } from "react-router";
import type { Route } from "./+types/project";
import { PROJECTS, type ProjectItem } from "../data/portfolio";

export function meta({ params }: Route.MetaArgs) {
  const project = PROJECTS.find((p) => p.id === params.slug);
  if (!project) {
    return [{ title: "Project Not Found — Alex Rivera" }];
  }
  return [
    { title: `Project ${Number(project.number)} · ${project.title} — Alex Rivera` },
    { name: "description", content: project.summary },
  ];
}

function ConcentricArtwork({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const radii = [26, 44, 62, 80, 98, 116, 134, 152, 170, 188];
  const centerX = 330 - (index % 2) * 18;
  const centerY = 175 + ((index % 3) - 1) * 10;

  return (
    <div
      className="relative flex aspect-[16/10] w-full flex-col justify-end overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm"
      style={{ backgroundColor: project.cardBg }}
    >
      {/* Concentric groove rings */}
      <svg
        viewBox="0 0 480 320"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {radii.map((r, i) => (
          <circle
            key={r}
            cx={centerX}
            cy={centerY}
            r={r}
            stroke={project.accentColor}
            strokeOpacity={0.35 + (i % 2) * 0.12}
            strokeWidth="1.25"
          />
        ))}
      </svg>

      {/* Bottom-left title overlay */}
      <div className="relative z-10 max-w-xs sm:max-w-sm">
        <p
          className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase"
          style={{ color: project.accentColor }}
        >
          ALEX RIVERA &nbsp;/&nbsp; WORK {project.number}
        </p>
        <h2
          className="mt-1.5 text-3xl font-extrabold uppercase tracking-tight leading-[0.94] sm:text-4xl lg:text-[2.75rem]"
          style={{ color: project.accentColor }}
        >
          {project.title}
        </h2>
      </div>
    </div>
  );
}

export default function ProjectPage() {
  const { slug } = useParams();
  const projectIndex = PROJECTS.findIndex((p) => p.id === slug);

  if (projectIndex === -1) {
    return (
      <main className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#EAE6DF] px-3.5 py-1.5 text-xs font-medium text-[#1A1715] hover:bg-[#E0DBD2] transition-colors"
        >
          <span aria-hidden="true">←</span>
          <span>Homepage</span>
        </Link>
        <h1 className="mt-8 text-3xl font-bold tracking-tight text-[#1A1715]">
          Project not found
        </h1>
        <p className="mt-2 text-sm text-[#5E5852]">
          The requested project entry does not exist in the archive.
        </p>
      </main>
    );
  }

  const project = PROJECTS[projectIndex];
  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;
  const nextProject =
    projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : null;
  const totalCount = String(PROJECTS.length).padStart(2, "0");

  return (
    <main className="mx-auto max-w-[1160px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      {/* Top utility row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#EAE6DF] px-3.5 py-1.5 text-xs font-medium text-[#1A1715] hover:bg-[#E0DBD2] transition-colors"
        >
          <span aria-hidden="true">←</span>
          <span>Homepage</span>
        </Link>

        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-[#7A746E] uppercase">
          PROJECT ARCHIVE &nbsp;/&nbsp; {project.number} OF {totalCount}
        </p>
      </div>

      {/* Project Header */}
      <header className="mt-7 sm:mt-8">
        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#C85A32] uppercase">
          {project.category} &nbsp;/&nbsp; {project.year}
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#1A1715] sm:text-5xl">
          {project.title}
        </h1>
      </header>

      {/* Main content */}
      {project.youtubeId ? (
        <div className="mt-6 lg:mt-8 space-y-6">
          <div className="mx-auto w-full overflow-hidden rounded-2xl bg-black shadow-sm aspect-video">
            <iframe
              src={`https://www.youtube.com/embed/${project.youtubeId}`}
              title={project.title}
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <div className="rounded-xl bg-[#EFECE6] p-6 sm:p-7">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#C85A32] uppercase">
                  OVERVIEW
                </p>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#3A3531]">
                  {project.summary}
                </p>
              </div>
              <div className="md:col-span-5 md:border-l md:border-[#DFDAD0] md:pl-6">
                <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#8E8882] uppercase">
                  DELIVERABLES
                </p>
                <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#5E5852]">
                  {project.deliverablesText}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[#E5E0D7] px-2.5 py-1 text-[11px] font-medium text-[#3A3531]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-8 lg:grid-cols-12 lg:gap-8 items-start">
          <div className="lg:col-span-7">
            <ConcentricArtwork project={project} index={projectIndex} />
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-xl bg-[#EFECE6] p-6 sm:p-7">
              <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#C85A32] uppercase">
                OVERVIEW
              </p>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#3A3531]">
                {project.summary}
              </p>

              <div className="my-5 border-t border-[#DFDAD0]" />

              <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-[#8E8882] uppercase">
                DELIVERABLES
              </p>
              <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-[#5E5852]">
                {project.deliverablesText}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.deliverables.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[#E5E0D7] px-2.5 py-1 text-[11px] font-medium text-[#3A3531]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Bottom Archive Footer */}
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E4DC] pt-6">
        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-[#8E8882] uppercase">
          ALEX RIVERA &nbsp;/&nbsp; SELECTED WORK
        </p>

        <div className="flex items-center gap-2.5">
          {prevProject && (
            <Link
              to={`/projects/${prevProject.id}`}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#EAE6DF] px-4 py-2 text-xs font-medium text-[#1A1715] hover:bg-[#E0DBD2] transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>Project {Number(prevProject.number)}</span>
            </Link>
          )}
          {nextProject && (
            <Link
              to={`/projects/${nextProject.id}`}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#EAE6DF] px-4 py-2 text-xs font-medium text-[#1A1715] hover:bg-[#E0DBD2] transition-colors"
            >
              <span>Project {Number(nextProject.number)}</span>
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </footer>
    </main>
  );
}
