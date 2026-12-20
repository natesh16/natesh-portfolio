import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <main id="main">
      <section className="cosmic-banner relative flex min-h-[78svh] items-center overflow-hidden text-white">
        <div className="hero-mesh pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="hero-stars pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="in relative">
          <div className="mx-auto max-w-2xl">
            <span className="kicker text-mint">404 // Signal Lost</span>
            <h1 className="page-title mb-0 text-white">Page not found.</h1>
            <p className="mt-4 mb-8 text-[17px] leading-[1.7] text-[#a3aab8]">
              The page you are looking for does not exist or has moved out of orbit.
            </p>
            <Button href="/">Back to home</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
