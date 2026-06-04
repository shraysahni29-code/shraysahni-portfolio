"use client";

import { useEffect, useState } from "react";

type GeneratedAvatarProps = {
  size?: "sm" | "lg";
  className?: string;
};

export function GeneratedAvatar({ size = "lg", className = "" }: GeneratedAvatarProps) {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(
      () => {
        setBlink(true);
        window.setTimeout(() => setBlink(false), 140);
      },
      2600 + Math.round(Math.random() * 1400),
    );

    return () => window.clearInterval(interval);
  }, []);

  const isSmall = size === "sm";

  return (
    <div className={`avatar-wrap ${isSmall ? "avatar-sm" : "avatar-lg"} ${className}`}>
      <div className="avatar-bg" />
      <div className="avatar-head">
        <div className="avatar-hair" />
        <div className="avatar-brow avatar-brow-left" />
        <div className="avatar-brow avatar-brow-right" />

        <div className={`avatar-eye avatar-eye-left ${blink ? "blink" : ""}`} />
        <div className={`avatar-eye avatar-eye-right ${blink ? "blink" : ""}`} />

        <div className="avatar-glasses avatar-glasses-left" />
        <div className="avatar-glasses avatar-glasses-right" />
        <div className="avatar-glasses-bridge" />

        <div className="avatar-ear avatar-ear-left" />
        <div className="avatar-ear avatar-ear-right" />
        <div className="avatar-nose" />
        <div className="avatar-mouth" />
      </div>
      <div className="avatar-neck" />
      <div className="avatar-shoulders" />
    </div>
  );
}

