"use client";

import { useRef, useEffect } from "react";

interface GraphNode {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  label: string;
  size: number;
  color: string;
}

interface GraphEdge {
  from: number;
  to: number;
  strength: number;
}

const INITIAL_NODES: GraphNode[] = [
  { x: 0, y: 0, targetX: 400, targetY: 300, label: "HELIX", size: 18, color: "#00F0D4" },
  { x: 0, y: 0, targetX: 250, targetY: 150, label: "Agent A", size: 10, color: "#8B5CF6" },
  { x: 0, y: 0, targetX: 550, targetY: 180, label: "Agent B", size: 10, color: "#8B5CF6" },
  { x: 0, y: 0, targetX: 200, targetY: 400, label: "Agent C", size: 10, color: "#8B5CF6" },
  { x: 0, y: 0, targetX: 600, targetY: 420, label: "Agent D", size: 10, color: "#8B5CF6" },
  { x: 0, y: 0, targetX: 120, targetY: 250, label: "Data", size: 7, color: "#F59E0B" },
  { x: 0, y: 0, targetX: 680, targetY: 300, label: "Memory", size: 7, color: "#F59E0B" },
  { x: 0, y: 0, targetX: 350, targetY: 480, label: "Signal", size: 7, color: "#F59E0B" },
  { x: 0, y: 0, targetX: 480, targetY: 100, label: "Logic", size: 7, color: "#F59E0B" },
  { x: 0, y: 0, targetX: 300, targetY: 200, label: "Perceive", size: 6, color: "#52506E" },
  { x: 0, y: 0, targetX: 500, targetY: 350, label: "Decide", size: 6, color: "#52506E" },
  { x: 0, y: 0, targetX: 150, targetY: 350, label: "Act", size: 6, color: "#52506E" },
];

const EDGES: GraphEdge[] = [
  { from: 0, to: 1, strength: 1 },
  { from: 0, to: 2, strength: 1 },
  { from: 0, to: 3, strength: 1 },
  { from: 0, to: 4, strength: 1 },
  { from: 1, to: 5, strength: 0.6 },
  { from: 2, to: 6, strength: 0.6 },
  { from: 3, to: 7, strength: 0.6 },
  { from: 4, to: 6, strength: 0.6 },
  { from: 1, to: 9, strength: 0.4 },
  { from: 2, to: 8, strength: 0.4 },
  { from: 3, to: 11, strength: 0.4 },
  { from: 4, to: 10, strength: 0.4 },
  { from: 9, to: 10, strength: 0.3 },
  { from: 10, to: 11, strength: 0.3 },
  { from: 11, to: 9, strength: 0.3 },
  { from: 5, to: 9, strength: 0.3 },
  { from: 6, to: 10, strength: 0.3 },
  { from: 7, to: 11, strength: 0.3 },
  { from: 8, to: 9, strength: 0.3 },
];

export default function KnowledgeGraph({
  width = 800,
  height = 550,
}: {
  width?: number;
  height?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<GraphNode[]>([]);
  const timeRef = useRef(0);
  const frameRef = useRef<number>(0);
  const mouseRef = useRef({ x: -999, y: -999 });
  const hoveredRef = useRef(-1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.scale(dpr, dpr);

    // Init nodes with some organic offset
    nodesRef.current = INITIAL_NODES.map((n) => ({
      ...n,
      x: n.targetX + (Math.random() - 0.5) * 20,
      y: n.targetY + (Math.random() - 0.5) * 20,
    }));

    const onMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const onLeave = () => {
      mouseRef.current = { x: -999, y: -999 };
      hoveredRef.current = -1;
    };

    canvas.addEventListener("mousemove", onMouse);
    canvas.addEventListener("mouseleave", onLeave);

    const animate = () => {
      timeRef.current += 0.008;
      const t = timeRef.current;
      ctx.clearRect(0, 0, width, height);

      const nodes = nodesRef.current;
      const mouse = mouseRef.current;

      // Hover detection
      hoveredRef.current = -1;
      for (let i = 0; i < nodes.length; i++) {
        const dx = mouse.x - nodes[i].x;
        const dy = mouse.y - nodes[i].y;
        if (Math.sqrt(dx * dx + dy * dy) < 30) {
          hoveredRef.current = i;
          break;
        }
      }

      // Animate nodes toward targets with organic drift
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const drift = i === 0 ? 3 : 8;
        const speed = i === 0 ? 0.03 : 0.02;
        node.x += (node.targetX + Math.sin(t + i) * drift - node.x) * speed;
        node.y += (node.targetY + Math.cos(t + i * 0.7) * drift - node.y) * speed;
      }

      // Draw edges
      for (const edge of EDGES) {
        const from = nodes[edge.from];
        const to = nodes[edge.to];
        const isHighlighted =
          hoveredRef.current === edge.from || hoveredRef.current === edge.to;

        const opacity = isHighlighted ? 0.4 : 0.1 * edge.strength;

        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.strokeStyle = isHighlighted
          ? `rgba(0, 240, 212, ${opacity})`
          : `rgba(139, 92, 246, ${opacity})`;
        ctx.lineWidth = isHighlighted ? 1.5 : 0.8;
        ctx.stroke();

        // Traveling signal dot
        if (isHighlighted || edge.strength > 0.8) {
          const progress = (t * 0.5 + edge.from * 0.3) % 1;
          const sx = from.x + (to.x - from.x) * progress;
          const sy = from.y + (to.y - from.y) * progress;
          ctx.beginPath();
          ctx.arc(sx, sy, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 240, 212, ${isHighlighted ? 0.8 : 0.3})`;
          ctx.fill();
        }
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const isHovered = hoveredRef.current === i;
        const isConnected = EDGES.some(
          (e) =>
            (e.from === hoveredRef.current && e.to === i) ||
            (e.to === hoveredRef.current && e.from === i)
        );
        const isActive = isHovered || isConnected;

        // Glow
        if (isActive) {
          const gradient = ctx.createRadialGradient(
            node.x, node.y, 0,
            node.x, node.y, node.size * 3
          );
          gradient.addColorStop(0, `${node.color}33`);
          gradient.addColorStop(1, `${node.color}00`);
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.size * 3, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();
        }

        // Core circle
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        ctx.fillStyle = isActive ? node.color : `${node.color}88`;
        ctx.fill();

        // Border
        if (i === 0) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.size + 4, 0, Math.PI * 2);
          ctx.strokeStyle = `${node.color}44`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Label
        ctx.font = `${i === 0 ? "bold " : ""}${node.size < 8 ? 9 : 11}px "JetBrains Mono", monospace`;
        ctx.fillStyle = isActive ? "#E8E6F0" : "#8B89A6";
        ctx.textAlign = "center";
        ctx.fillText(node.label, node.x, node.y + node.size + 16);
      }

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameRef.current);
      canvas.removeEventListener("mousemove", onMouse);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, [width, height]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-auto"
      style={{ maxWidth: width, maxHeight: height }}
    />
  );
}
