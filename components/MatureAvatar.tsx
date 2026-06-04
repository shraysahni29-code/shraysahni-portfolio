"use client";

import { useEffect, useState } from "react";

type MatureAvatarProps = {
  size?: "sm" | "lg";
  className?: string;
};

export function MatureAvatar({ size = "lg", className = "" }: MatureAvatarProps) {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    let timer = 0;
    const run = () => {
      setBlink(true);
      window.setTimeout(() => setBlink(false), 130);
      timer = window.setTimeout(run, 2200 + Math.random() * 1800);
    };
    timer = window.setTimeout(run, 1000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={`mav-root ${size === "sm" ? "mav-sm" : "mav-lg"} ${className}`}>
      <div className="mav-bg" />
      <div className="mav-head">
        <div className="mav-hair" />
        <div className="mav-hair-highlight" />
        <div className="mav-ear mav-ear-left" />
        <div className="mav-ear mav-ear-right" />

        <div className="mav-brow mav-brow-left" />
        <div className="mav-brow mav-brow-right" />

        <div className={`mav-eye mav-eye-left ${blink ? "mav-blink" : ""}`} />
        <div className={`mav-eye mav-eye-right ${blink ? "mav-blink" : ""}`} />

        <div className="mav-glasses mav-glasses-left" />
        <div className="mav-glasses mav-glasses-right" />
        <div className="mav-bridge" />
        <div className="mav-shine mav-shine-left" />
        <div className="mav-shine mav-shine-right" />

        <div className="mav-nose" />
        <div className="mav-mustache" />
        <div className="mav-mouth" />
      </div>

      <div className="mav-neck" />
      <div className="mav-collar" />
      <div className="mav-shoulders" />
    </div>
  );
}

