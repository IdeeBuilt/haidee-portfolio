const stats = [
  { value: "8+", label: "Years in QA" },
  { value: "8", label: "Production sites" },
  { value: "Days", label: "Not weeks, to ship" },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pt-24 pb-16 sm:px-8"
    >
      {/* background layers */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* faint grid, faded toward edges */}
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        {/* cyan blob */}
        <div className="absolute -left-32 -top-24 h-[34rem] w-[34rem] rounded-full bg-accent/20 blur-[120px] animate-pulse-glow" />
        {/* indigo blob */}
        <div className="absolute -right-24 top-1/3 h-[30rem] w-[30rem] rounded-full bg-accent2/20 blur-[120px] animate-pulse-glow" />
        {/* central lift */}
        <div className="absolute left-1/2 top-1/2 h-[24rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[100px]" />
      </div>

      <div className="relative mx-auto w-full max-w-4xl text-center">
        <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/10 bg-card/60 px-4 py-1.5 font-mono text-xs text-muted opacity-0 backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Available for freelance work
        </span>

        <p
          className="animate-fade-up mt-8 font-mono text-sm tracking-wide text-accent opacity-0"
          style={{ animationDelay: "80ms" }}
        >
          Hi, I&apos;m Haidee Manabat
        </p>

        <h1
          className="animate-fade-up mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-foreground opacity-0 text-balance sm:text-6xl lg:text-7xl"
          style={{ animationDelay: "160ms" }}
        >
          Web Developer &amp;{" "}
          <span className="gradient-text">Automation Specialist</span>
        </h1>

        <p
          className="animate-fade-up mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted opacity-0 text-balance sm:text-xl"
          style={{ animationDelay: "240ms" }}
        >
          I build websites that work and automations that save you hours —
          shipped to production, not just mockups.
        </p>

        <div
          className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-4 opacity-0 sm:flex-row"
          style={{ animationDelay: "320ms" }}
        >
          <a
            href="#projects"
            className="w-full rounded-xl gradient-cta px-7 py-3.5 text-center font-semibold text-background glow-cta sm:w-auto"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="glow-hover w-full rounded-xl border border-white/15 bg-card/60 px-7 py-3.5 text-center font-semibold text-foreground backdrop-blur sm:w-auto"
          >
            Get in Touch
          </a>
        </div>

        <div
          className="animate-fade-up mx-auto mt-14 grid max-w-lg grid-cols-3 gap-4 opacity-0"
          style={{ animationDelay: "400ms" }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-foreground sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 font-mono text-xs text-muted">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <p
          className="animate-fade-up mt-12 font-mono text-xs text-muted opacity-0"
          style={{ animationDelay: "480ms" }}
        >
          Iloilo City, Philippines · Working remotely worldwide
        </p>
      </div>
    </section>
  );
}
