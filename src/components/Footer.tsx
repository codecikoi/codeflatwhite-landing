"use client";

export default function Footer() {
  return (
    <footer id="contact" className="relative px-6 pb-12 pt-20 md:px-12 lg:px-24">
      {/* Gradient divider */}
      <div className="mx-auto mb-12 h-px max-w-6xl bg-gradient-to-r from-transparent via-accent-purple/50 to-transparent" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {/* Brand */}
        <div>
          <h3 className="mb-3 bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-lg font-bold text-transparent">
            codeflatwhite
          </h3>
          <p className="text-sm leading-relaxed text-foreground/40">
            Building AI-powered products for Korean expats and language learners.
            Crafted with care from Seoul.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="mb-3 text-sm font-medium text-foreground/60">
            Quick Links
          </h4>
          <div className="flex flex-col gap-2">
            <a href="#projects" className="text-sm text-foreground/40 transition-colors hover:text-foreground/70">
              Projects
            </a>
            <a href="#tech" className="text-sm text-foreground/40 transition-colors hover:text-foreground/70">
              Tech Stack
            </a>
            <a href="https://github.com/codeflatwhite" target="_blank" rel="noopener noreferrer" className="text-sm text-foreground/40 transition-colors hover:text-foreground/70">
              GitHub
            </a>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-3 text-sm font-medium text-foreground/60">
            Get in Touch
          </h4>
          <div className="flex flex-col gap-2">
            <a href="mailto:hello@codeflatwhite.dev" className="text-sm text-foreground/40 transition-colors hover:text-foreground/70">
              hello@codeflatwhite.dev
            </a>
            <a href="https://twitter.com/codeflatwhite" target="_blank" rel="noopener noreferrer" className="text-sm text-foreground/40 transition-colors hover:text-foreground/70">
              Twitter / X
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-12 max-w-6xl border-t border-foreground/5 pt-6 text-center">
        <p className="text-xs text-foreground/30">
          &copy; {new Date().getFullYear()} codeflatwhite. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
