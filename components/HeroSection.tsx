"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const roles = ["Frontend Developer", "UI/UX Enthusiast", "Software Engineer"] as const;

export function HeroSection() {
  const [typedRole, setTypedRole] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const blobARef = useRef<HTMLDivElement | null>(null);
  const blobBRef = useRef<HTMLDivElement | null>(null);
  const blobCRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const nextLength = isDeleting ? typedRole.length - 1 : typedRole.length + 1;

    const delay = isDeleting ? 55 : 95;
    const timeout = window.setTimeout(() => {
      setTypedRole(currentRole.slice(0, Math.max(0, nextLength)));

      if (!isDeleting && nextLength >= currentRole.length) {
        window.setTimeout(() => setIsDeleting(true), 1100);
      } else if (isDeleting && nextLength <= 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [typedRole, isDeleting, roleIndex]);

  useEffect(() => {
    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    // Use requestAnimationFrame for smooth 60fps-ish parallax updates.
    const animate = () => {
      smoothX += (pointerX - smoothX) * 0.08;
      smoothY += (pointerY - smoothY) * 0.08;

      if (blobARef.current) {
        blobARef.current.style.transform = `translate3d(${smoothX * 18}px, ${smoothY * 14}px, 0)`;
      }
      if (blobBRef.current) {
        blobBRef.current.style.transform = `translate3d(${smoothX * -14}px, ${smoothY * 10}px, 0)`;
      }
      if (blobCRef.current) {
        blobCRef.current.style.transform = `translate3d(${smoothX * 10}px, ${smoothY * -12}px, 0)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const onMove = (event: MouseEvent) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="reveal relative flex min-h-[70svh] items-center overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-14 text-slate-100 sm:px-6 lg:px-8">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(99,102,241,0.2),transparent_40%)]" />

      <div
        aria-hidden
        ref={blobARef}
        className="hero-float absolute -left-16 top-24 h-64 w-64 rounded-full bg-pink-500/30 blur-3xl"
      />
      <div
        aria-hidden
        ref={blobBRef}
        className="hero-float-delayed absolute right-8 top-16 h-72 w-72 rounded-full bg-yellow-400/25 blur-3xl"
      />
      <div
        aria-hidden
        ref={blobCRef}
        className="hero-float-slow absolute bottom-16 right-1/4 h-72 w-72 rounded-full bg-green-500/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
            Portfolio
          </p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-100 sm:text-6xl">
            I am Shray Sahni, a software engineer as well as a backend developer and UI/UX
            enthusiast.
          </h1>
          <p className="mt-5 min-h-8 text-xl text-slate-200 sm:text-2xl">
            <span>{typedRole}</span>
            <span className="ml-1 inline-block h-6 w-0.5 animate-pulse bg-slate-300 align-middle" />
          </p>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-slate-300">
            I recently left Google after a decade and am open to full-time software engineering roles.
            I enjoy building reliable products and thoughtful user experiences.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-full bg-indigo-500 px-7 text-sm font-semibold text-slate-50 transition duration-300 hover:bg-indigo-400"
            >
              Hire me
            </a>
            <a
              href="#experience"
              className="inline-flex h-12 items-center justify-center rounded-full border border-slate-700 bg-slate-900/60 px-7 text-sm font-semibold text-slate-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-500"
            >
              View experience
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xs sm:max-w-sm">
          <div className="rounded-[2rem] bg-gradient-to-br from-indigo-500 via-indigo-400 to-cyan-400 p-[3px] shadow-2xl shadow-indigo-500/20">
            <Image
              alt="Portfolio portrait"
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80"
              width={900}
              height={1040}
              className="h-[26rem] w-full rounded-[1.85rem] object-cover"
            />
          </div>
        </div>
      </div>

    </section>
  );
}
