import { FiArrowRight, FiArrowUpRight, FiCheck } from 'react-icons/fi';
import { hero } from '../data/consulting';
import Button from './ui/Button';
import SpaceGraphics from './SpaceGraphics';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="hero-mesh pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-stars pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="in relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="hero-copy w-full">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-solid border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-mint">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
            </span>
            {hero.availability}
          </p>

          <h1 className="hero-title mt-6 font-semibold text-white">
            Freelance Full-Stack Developer & UI/UX Designer
          </h1>

          <p className="mt-6 w-full text-[17px] leading-[1.7] text-[#a3aab8]">
            {hero.subheadline}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="#contact">
              {hero.primaryCta}
              <FiArrowRight aria-hidden="true" />
            </Button>
            <Button href="#pricing" variant="secondary">
              {hero.secondaryCta}
            </Button>
          </div>

          <a
            href="#contact"
            className="mt-4 inline-flex w-fit items-center gap-1.5 text-[13.5px] font-medium text-[#c7ccd6] underline decoration-white/25 underline-offset-4 transition hover:text-mint hover:decoration-mint"
          >
            {hero.callCta}
            <FiArrowUpRight aria-hidden="true" />
          </a>

          <ul className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-solid border-white/10 pt-6 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8b93a3]">
            {hero.proof.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <FiCheck className="shrink-0 text-mint" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          </div>

          <div className="flex items-center justify-center lg:justify-end">
            <SpaceGraphics />
          </div>
        </div>
      </div>
    </section>
  );
}
