"use client";

import { useEffect, useRef } from "react";

interface ConfettiProps {
  trigger: boolean; // start confetti when true
}

export default function Confetti({ trigger }: ConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!trigger) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: {
      x: number;
      y: number;
      dx: number;
      dy: number;
      color: string;
      size: number;
      alpha: number; // for fading
      fade: number;
    }[] = [];

    const colors = ["#7f5cff", "#4cc9f0", "#ff5c8a", "#ffb703"];

    for (let i = 0; i < 200; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        dx: (Math.random() - 0.5) * 3,
        dy: Math.random() * 4 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.floor(Math.random() * 6 + 4), // pixel squares
        alpha: 1,
        fade: Math.random() * 0.02 + 0.005, // slower fade
      });
    }

    let animationId: number;

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        p.alpha -= p.fade;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(p.alpha, 0);
        ctx.fillRect(p.x, p.y, p.size, p.size);
        ctx.globalAlpha = 1;

        // respawn at top if off screen or fully faded
        if (p.y > canvas.height || p.alpha <= 0) {
          p.y = -p.size;
          p.x = Math.random() * canvas.width;
          p.alpha = 1;
        }
      });

      animationId = requestAnimationFrame(animate);
    }

    animate();

    const timeout = setTimeout(() => {
      cancelAnimationFrame(animationId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 4000); // lasts ~4s for smoother fade

    return () => {
      cancelAnimationFrame(animationId);
      clearTimeout(timeout);
    };
  }, [trigger]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        pointerEvents: "none",
        width: "100%",
        height: "100%",
        zIndex: 10,
        imageRendering: "pixelated", // pixelated style
      }}
    />
  );
}