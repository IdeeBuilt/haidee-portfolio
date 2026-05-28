const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#projects", label: "Work" },
  { href: "/#blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg gradient-cta font-mono text-sm font-bold text-background">
            HM
          </span>
          <div>
            <div className="text-sm font-semibold text-foreground">
              Haidee Manabat
            </div>
            <div className="font-mono text-xs text-muted">
              Web Developer &amp; Automation Specialist
            </div>
          </div>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-8 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-white/5 pt-6 sm:flex-row">
        <p className="font-mono text-xs text-muted">
          © {new Date().getFullYear()} Haidee Manabat. All rights reserved.
        </p>
        <p className="font-mono text-xs text-muted">
          Built with Next.js &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
