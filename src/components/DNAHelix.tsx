"use client";

import { useRef, useEffect, useCallback } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  pulse: number;
  pulseSpeed: number;
  connections: number[];
  hue: number;
}

export default function DNAHelix({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<Node[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const frameRef = useRef<number>(0);
  const timeRef = useRef(0);

  const initNodes = useCallback((w: number, h: number) => {
    const count = Math.min(Math.floor((w * h) / 12000), 80);
    const nodes: Node[] = [];
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2.5 + 1,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.008 + Math.random() * 0.015,
        connections: [],
        hue: Math.random() > 0.6 ? 1 : 0,
      });
    }
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 250) {
          nodes[i].connections.push(j);
        }
      }
    }
    nodesRef.current = nodes;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.scale(dpr, dpr);
      initNodes(window.innerWidth, window.innerHeight);
    };

    const onMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouse, { passive: true });

    const animate = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const nodes = nodesRef.current;
      const mouse = mouseRef.current;
      timeRef.current += 0.016;

      // Draw flowing DNA ribbons behind nodes
      const ribbonY = h * 0.5;
      ctx.beginPath();
      ctx.moveTo(0, ribbonY);
      for (let x = 0; x < w; x += 4) {
        const wave1 = Math.sin(x * 0.003 + timeRef.current * 0.5) * 60;
        const wave2 = Math.sin(x * 0.005 + timeRef.current * 0.3) * 30;
        ctx.lineTo(x, ribbonY + wave1 + wave2);
      }
      const isDark = document.documentElement.classList.contains("dark");
      ctx.strokeStyle = isDark ? "rgba(0, 240, 212, 0.04)" : "rgba(0, 155, 141, 0.04)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, ribbonY);
      for (let x = 0; x < w; x += 4) {
        const wave1 = Math.sin(x * 0.003 + timeRef.current * 0.5 + Math.PI) * 60;
        const wave2 = Math.sin(x * 0.005 + timeRef.current * 0.3 + Math.PI) * 30;
        ctx.lineTo(x, ribbonY + wave1 + wave2);
      }
      ctx.strokeStyle = isDark ? "rgba(139, 92, 246, 0.03)" : "rgba(124, 58, 237, 0.03)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Draw cross-links between ribbons
      for (let x = 0; x < w; x += 120) {
        const wave1 = Math.sin(x * 0.003 + timeRef.current * 0.5) * 60;
        const wave2 = Math.sin(x * 0.003 + timeRef.current * 0.5 + Math.PI) * 60;
        ctx.beginPath();
        ctx.moveTo(x, ribbonY + wave1);
        ctx.lineTo(x + 40, ribbonY + wave2);
        ctx.strokeStyle = isDark ? "rgba(0, 240, 212, 0.025)" : "rgba(0, 155, 141, 0.025)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      for (const node of nodes) {
        node.pulse += node.pulseSpeed;

        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 250) {
          const force = (250 - dist) / 250 * 0.025;
          node.vx += dx * force * 0.01;
          node.vy += dy * force * 0.01;
        }

        node.vx *= 0.985;
        node.vy *= 0.985;
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0) { node.x = 0; node.vx *= -1; }
        if (node.x > w) { node.x = w; node.vx *= -1; }
        if (node.y < 0) { node.y = 0; node.vy *= -1; }
        if (node.y > h) { node.y = h; node.vy *= -1; }
      }

      // Draw connections with gradient
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        for (const j of node.connections) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const opacity = Math.max(0, 1 - dist / 250) * 0.2;

          const grad = ctx.createLinearGradient(node.x, node.y, other.x, other.y);
          if (isDark) {
            grad.addColorStop(0, `rgba(0, 240, 212, ${opacity})`);
            grad.addColorStop(1, `rgba(139, 92, 246, ${opacity * 0.6})`);
          } else {
            grad.addColorStop(0, `rgba(0, 155, 141, ${opacity})`);
            grad.addColorStop(1, `rgba(124, 58, 237, ${opacity * 0.6})`);
          }

          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      // Draw nodes with enhanced glow
      for (const node of nodes) {
        const pulseOpacity = 0.4 + Math.sin(node.pulse) * 0.35;
        const isNearMouse =
          Math.sqrt(
            (mouse.x - node.x) ** 2 + (mouse.y - node.y) ** 2
          ) < 180;

        // Outer glow
        const glowSize = isNearMouse ? 35 : 20;
        const gradient = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, glowSize
        );
        if (node.hue === 0) {
          gradient.addColorStop(0, isDark ? `rgba(0, 240, 212, ${isNearMouse ? 0.25 : 0.1})` : `rgba(0, 155, 141, ${isNearMouse ? 0.2 : 0.08})`);
          gradient.addColorStop(1, "rgba(0, 240, 212, 0)");
        } else {
          gradient.addColorStop(0, isDark ? `rgba(139, 92, 246, ${isNearMouse ? 0.2 : 0.08})` : `rgba(124, 58, 237, ${isNearMouse ? 0.15 : 0.06})`);
          gradient.addColorStop(1, "rgba(139, 92, 246, 0)");
        }
        ctx.beginPath();
        ctx.arc(node.x, node.y, glowSize, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core node
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * (isNearMouse ? 1.5 : 1), 0, Math.PI * 2);
        if (node.hue === 0) {
          ctx.fillStyle = isDark
            ? `rgba(0, 240, 212, ${pulseOpacity + (isNearMouse ? 0.3 : 0)})`
            : `rgba(0, 155, 141, ${pulseOpacity + (isNearMouse ? 0.2 : 0)})`;
        } else {
          ctx.fillStyle = isDark
            ? `rgba(139, 92, 246, ${pulseOpacity + (isNearMouse ? 0.2 : 0)})`
            : `rgba(124, 58, 237, ${pulseOpacity + (isNearMouse ? 0.15 : 0)})`;
        }
        ctx.fill();
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
    };
  }, [initNodes]);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 z-0 pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
}
