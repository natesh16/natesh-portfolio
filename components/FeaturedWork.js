import { FiArrowUpRight, FiCheck, FiExternalLink, FiGithub, FiLock } from 'react-icons/fi';
import { featuredProjects } from '../data/consulting';

export default function FeaturedWork() {
  return (
    <section id="work" className="relative overflow-hidden bg-[var(--cosmos-work)] py-24 text-white sm:py-28">
      <div
        className="cosmic-glow-a pointer-events-none absolute -left-32 top-16 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgb(var(--accent-2-rgb)/0.16),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="cosmic-glow-b pointer-events-none absolute -right-24 bottom-12 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgb(var(--accent-rgb)/0.15),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />
      <div className="in relative">
        <div className="w-full">
          <span className="kicker text-mint">Selected Builds</span>
          <h2 className="mb-0 text-[clamp(2rem,4.2vw,3.05rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
            Production systems &amp; custom internal platforms.
          </h2>
          <p className="mt-4 mb-0 text-[16.5px] leading-[1.7] text-[#9ca3af]">
            From live e-commerce storefronts to private research tools built for custom workflows.
          </p>
        </div>

        <div className="mt-12 grid gap-8">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl border border-solid border-white/10 bg-[#11151f] p-7 shadow-glow sm:p-10"
            >
              <div className="flex flex-col justify-between gap-5 border-b border-solid border-white/10 pb-6 sm:flex-row sm:items-end">
                <div className="min-w-0 flex-1">
                  <span className="kicker mb-2 text-mint">{project.badge}</span>
                  <h3 className="mb-0 text-[clamp(1.45rem,2.8vw,2rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-white">
                    {project.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-mint px-4 py-2.5 text-[13.5px] font-semibold text-obsidian transition hover:bg-[var(--mint-bright)]"
                    >
                      View Live Demo
                      <FiExternalLink aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-solid border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-[11.5px] text-[#9ca3af]">
                      <FiLock aria-hidden="true" />
                      Private / Custom Build
                    </span>
                  )}
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-solid border-white/15 bg-white/[0.04] px-4 py-2.5 text-[13.5px] font-medium text-[#d1d5db] transition hover:border-mint/50 hover:text-mint"
                    >
                      <FiGithub aria-hidden="true" />
                      Source Code
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="mt-7 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <p className="text-[16px] leading-[1.7] text-[#c7ccd6]">
                  {project.summary} {' '}
                  <a
                    href="/blog/connecting-express-mongodb-mongoose"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 text-emerald-600 hover:text-emerald-500 transition text-[14px]"
                  >
                    Read related tutorial
                  </a>
                </p>

                  <ul className="mt-6 grid gap-3">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[14.5px] text-[#e5e7eb]">
                        <FiCheck className="mt-1 shrink-0 text-mint" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-solid border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11.5px] text-mint"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-4 rounded-xl border border-solid border-white/10 bg-obsidian p-6">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-mint">
                      Architecture Snapshot
                    </span>
                    <div className="mt-5 grid gap-4">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="flex items-baseline justify-between border-b border-solid border-white/10 pb-3 last:border-b-0 last:pb-0"
                        >
                          <span className="text-[13.5px] text-[#9ca3af]">{m.label}</span>
                          <span className="text-[22px] font-semibold tracking-[-0.02em] text-mint">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a
                    href="#contact"
                    className="mt-4 inline-flex items-center justify-between rounded-lg border border-solid border-mint/40 bg-mint/10 px-4 py-3 text-[13.5px] font-medium text-mint transition hover:bg-mint hover:text-obsidian"
                  >
                    <span>{project.ctaLabel}</span>
                    <FiArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
