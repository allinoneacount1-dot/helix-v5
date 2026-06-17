"use client";

import { useRef, useEffect } from "react";

interface Agent {
  x: number;
  y: number;
  angle: number;
  orbitRadius: number;
  orbitSpeed: number;
  size: number;
  label: string;
  color: string;
  trail: { x: number; y: number }[];
}

const AGENTS: Omit<Agent, "x" | "y" | "trail">[] = [
  { angle: 0, orbitRadius: 0, orbitSpeed: 0, size: 20, label: "CORE", color: "#00F0D4" },
  { angle: 0.5, orbitRadius: 80, orbitSpeed: 0.008, size: 8, label: "Scout", color: "#8B5CF6" },
  { angle: 1.5, orbitRadius: 80, orbitSpeed: -0.006, size: 8, label: "Analyst", color: "#8B5CF6" },
  { angle: 2.8, orbitRadius: 120, orbitSpeed: 0.005, size: 6, label: "Sentinel", color: "#A78BFA" },
  { angle: 3.6, orbitRadius: 120, orbitSpeed: -0.004, size: 6, label: "Builder", color: "#A78BFA" },
  { angle: 4.5, orbitRadius: 160, orbitSpeed: 0.003, size: 5, label: "Oracle", color: "#F59E0B" },
  { angle: 5.5, orbitRadius: 160, orbitSpeed: -0.003, size: 5, label: "Weaver", color: "#F59E0B" },
  { angle: 0, orbitRadius: 60, orbitSpeed: 0.012, size: 4, label: "", color: "#52506E" },
  { angle: 2, orbitRadius: 100, orbitSpeed: -0.007, size: 4, label: "", color: "#52506E" },
  { angle: 4, orbitRadius: 140, orbitSpeed: 0.004, size: 4, label: "", color: "#52506E" },
];

export default function AgentConstellation({
  size = 400,
}: {
  size?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const agentsRef = useRef<Agent[]>([]);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = size + "px";
    canvas.style.height = size + "px";
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;

    agentsRef.current = AGENTS.map((a) => ({
      ...a,
      x: cx + Math.cos(a.angle) * a.orbitRadius,
      y: cy + Math.sin(a.angle) * a.orbitRadius,
      trail: [],
    }));

    const animate = () => {
      ctx.clearRect(0, 0, size, size);

      const agents = agentsRef.current;

      // Update positions
      for (let i = 0; i < agents.length; i++) {
        const agent = agents[i];
        agent.angle += agent.orbitSpeed;

        if (i === 0) {
          // Core stays centered
          agent.x = cx;
          agent.y = cy;
        } else {
          agent.x = cx + Math.cos(agent.angle) * agent.orbitRadius;
          agent.y = cy + Math.sin(agent.angle) * agent.orbitRadius;
        }

        // Trail
        agent.trail.push({ x: agent.x, y: agent.y });
        if (agent.trail.length > 20) agent.trail.shift();
      }

      // Draw orbit rings
      const orbits = [60, 80, 100, 120, 140, 160];
      for (const r of orbits) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Draw trails
      for (let i = 1; i < agents.length; i++) {
        const agent = agents[i];
        if (agent.trail.length < 2) continue;

        for (let j = 1; j < agent.trail.length; j++) {
          const alpha = j / agent.trail.length * 0.2;
          ctx.beginPath();
          ctx.moveTo(agent.trail[j - 1].x, agent.trail[j - 1].y);
          ctx.lineTo(agent.trail[j].x, agent.trail[j].y);
          ctx.strokeStyle = `${agent.color}${Math.floor(alpha * 255).toString(16).padStart(2, "0")}`;
          ctx.lineWidth = agent.size * 0.3;
          ctx.stroke();
        }
      }

      // Draw connection lines from agents to core
      for (let i = 1; i < agents.length; i++) {
        const agent = agents[i];
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(agent.x, agent.y);
        ctx.strokeStyle = `${agent.color}15`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Draw agents
      for (let i = 0; i < agents.length; i++) {
        const agent = agents[i];

        // Glow
        const gradient = ctx.createRadialGradient(
          agent.x, agent.y, 0,
          agent.x, agent.y, agent.size * 2.5
        );
        gradient.addColorStop(0, `${agent.color}30`);
        gradient.addColorStop(1, `${agent.color}00`);
        ctx.beginPath();
        ctx.arc(agent.x, agent.y, agent.size * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(agent.x, agent.y, agent.size, 0, Math.PI * 2);
        ctx.fillStyle = agent.color;
        ctx.fill();

        // Label
        if (agent.label) {
          ctx.font = '9px "JetBrains Mono", monospace';
          ctx.fillStyle = "#8B89A6";
          ctx.textAlign = "center";
          ctx.fillText(agent.label, agent.x, agent.y + agent.size + 14);
        }
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameRef.current);
  }, [size]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-auto"
      style={{ maxWidth: size, maxHeight: size }}
    />
  );
}
