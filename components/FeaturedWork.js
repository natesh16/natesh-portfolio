import { FiArrowUpRight, FiCheck, FiExternalLink } from 'react-icons/fi';
import { featuredProject } from '../data/consulting';

export default function FeaturedWork() {
  return (
    <section id="work" className="bg-slate-950 py-24 text-white sm:py-28">
      <div className="in">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="kicker text-mint">{featuredProject.badge}</span>
            <h2 className="mb-0 text-[clamp(2rem,4.2vw,3.05rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
              {featuredProject.title}
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={featuredProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-mint px-4 py-2.5 text-[13.5px] font-semibold text-obsidian transition hover:bg-[#6ee7b7]"
            >
              View Live Demo
              <FiExternalLink aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-8 rounded-2xl border border-solid border-white/10 bg-[#11151f] p-7 shadow-glow sm:p-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-[16px] leading-[1.7] text-[#c7ccd6]">{featuredProject.summary}</p>

            <ul className="mt-7 grid gap-3">
              {featuredProject.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14.5px] text-[#e5e7eb]">
                  <FiCheck className="mt-1 shrink-0 text-mint" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {featuredProject.stack.map((tech) => (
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
                {featuredProject.metrics.map((m) => (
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
              <span>Want a custom store like this?</span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
