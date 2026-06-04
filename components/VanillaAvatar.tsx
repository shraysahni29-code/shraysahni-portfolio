"use client";

import { useEffect, useState } from "react";

type VanillaAvatarProps = {
  size?: "sm" | "lg";
  className?: string;
};

export function VanillaAvatar({ size = "lg", className = "" }: VanillaAvatarProps) {
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    let timeoutId = 0;

    const loop = () => {
      setBlink(true);
      window.setTimeout(() => setBlink(false), 130);
      const next = 2000 + Math.random() * 1800;
      timeoutId = window.setTimeout(loop, next);
    };

    timeoutId = window.setTimeout(loop, 900);
    return () => window.clearTimeout(timeoutId);
  }, []);

  if (size === "sm") {
    return (
      <div
        className={className}
        style={{
          width: 32,
          height: 32,
          borderRadius: 9999,
          overflow: "hidden",
          border: "0",
          background: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
          position: "relative",
          display: "block",
        }}
        aria-hidden
      >
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "20%",
            width: "52%",
            height: "48%",
            transform: "translateX(-50%)",
            borderRadius: "48% 48% 45% 45%",
            background: "#efc4a1",
          }}
        />
      </div>
    );
  }

  return (
    <div
      className={className}
      aria-label="Generated avatar with glasses"
      role="img"
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: 220,
        borderRadius: 24,
        overflow: "hidden",
        border: "2px solid rgba(99,102,241,0.3)",
        background:
          "radial-gradient(circle at 20% 20%, rgba(99,102,241,0.35), transparent 38%), radial-gradient(circle at 80% 18%, rgba(56,189,248,0.26), transparent 34%), linear-gradient(180deg,#1e293b 0%,#0f172a 60%,#111827 100%)",
        display: "block",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "18%",
          left: "50%",
          width: "50%",
          height: "44%",
          transform: "translateX(-50%)",
          borderRadius: "48% 48% 45% 45%",
          background: "#efc4a1",
          boxShadow: "inset 0 -10px 0 rgba(0,0,0,0.06)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-4%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "94%",
            height: "35%",
            background: "#0b1220",
            borderRadius: "45% 45% 36% 36%",
          }}
        />

        <div
          style={{
            position: "absolute",
            top: "42%",
            left: "30%",
            width: "8%",
            height: blink ? "1%" : "4%",
            borderRadius: 99,
            background: "#0f172a",
            transition: "height 120ms ease",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "42%",
            right: "30%",
            width: "8%",
            height: blink ? "1%" : "4%",
            borderRadius: 99,
            background: "#0f172a",
            transition: "height 120ms ease",
          }}
        />

        <div
          style={{
            position: "absolute",
            top: "37%",
            left: "20%",
            width: "24%",
            height: "12%",
            border: "2px solid rgba(30,41,59,0.92)",
            borderRadius: 10,
            background: "rgba(125,211,252,0.09)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "37%",
            right: "20%",
            width: "24%",
            height: "12%",
            border: "2px solid rgba(30,41,59,0.92)",
            borderRadius: 10,
            background: "rgba(125,211,252,0.09)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "41%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "10%",
            height: "2%",
            borderRadius: 99,
            background: "rgba(30,41,59,0.95)",
          }}
        />

        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: "16%",
            transform: "translateX(-50%)",
            width: "19%",
            height: "3%",
            borderRadius: 99,
            background: "#7f1d1d",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          top: "56%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "15%",
          height: "10%",
          borderRadius: 10,
          background: "#e3b087",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: "-2%",
          transform: "translateX(-50%)",
          width: "84%",
          height: "35%",
          borderRadius: "48% 48% 0 0",
          background: "linear-gradient(180deg,#2563eb 0%,#1d4ed8 100%)",
        }}
      />
    </div>
  );
}

