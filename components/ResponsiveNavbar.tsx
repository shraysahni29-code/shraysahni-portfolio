"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#charges", label: "Charges" },
  { href: "#skill-highlights", label: "Highlights" },
  { href: "#case-studies", label: "Case Studies" },
  { href: "#contact", label: "Contact" },
  { href: "#education", label: "Education" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#blog", label: "Blog" },
  { href: "#insights", label: "Insights" },
  { href: "#press-mentions", label: "Press" },
  { href: "#personal-projects", label: "Personal" },
] as const;

export function ResponsiveNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-[88rem] items-center justify-between px-2 sm:px-2.5 lg:px-3">
        <a
          className="inline-flex items-center gap-2 rounded-md px-1 py-0.5 text-slate-100 transition-colors hover:text-indigo-200"
          href="#top"
        >
          <span className="md:hidden">
            <span className="inline-flex h-8 w-8 overflow-hidden rounded-full border border-slate-700">
              <Image
                src="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=160&q=80"
                alt="Shray profile avatar"
                width={32}
                height={32}
                className="h-full w-full object-cover"
              />
            </span>
          </span>
          <span className="text-sm font-semibold tracking-tight sm:text-[0.95rem]">Shray Sahni</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-5 text-sm text-slate-300 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} className="transition-colors hover:text-indigo-300" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="group inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-200 transition-colors hover:border-slate-500 hover:text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 md:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="relative h-4 w-5" aria-hidden>
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition-all duration-300 ${
                isOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-0.5 w-5 bg-current transition-all duration-300 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 top-[14px] h-0.5 w-5 bg-current transition-all duration-300 ${
                isOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-slate-800 bg-slate-950/95 transition-all duration-300 md:hidden ${
          isOpen ? "max-h-[24rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="mx-auto flex w-full max-w-[88rem] flex-col px-2 py-2 sm:px-2.5 lg:px-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded-md px-2 py-2.5 text-sm text-slate-200 transition-colors hover:bg-slate-900 hover:text-indigo-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <button
        type="button"
        aria-hidden={!isOpen}
        tabIndex={isOpen ? 0 : -1}
        onClick={closeMenu}
        className={`fixed inset-0 z-[-1] bg-slate-950/35 backdrop-blur-[1px] transition-opacity duration-300 md:hidden ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
    </header>
  );
}
