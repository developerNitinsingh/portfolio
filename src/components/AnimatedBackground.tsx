"use client";

import { useEffect, useRef } from "react";

function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const context = canvas.getContext("2d");
    if (!context) return undefined;
    let width = 0,
      height = 0,
      animationFrame = 0,
      time = 0,
      mouseX = -9999,
      mouseY = -9999;
    const cols = 32;
    const rows = 20;
    const points: {
      col: number;
      row: number;
      phase: number;
      speed: number;
      amplitude: number;
    }[] = [];
    for (let row = 0; row <= rows; row += 1) {
      for (let col = 0; col <= cols; col += 1) {
        points.push({
          col,
          row,
          phase: Math.random() * Math.PI * 2,
          speed: 0.003 + Math.random() * 0.004,
          amplitude: 1.8 + Math.random() * 2.8,
        });
      }
    }
    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    const handleMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    };
    const draw = () => {
      context.clearRect(0, 0, width, height);
      time += 0.011;
      const cellWidth = width / cols,
        rowHeight = height / rows,
        stride = cols + 1;
      const positions = points.map((point) => {
        const baseX = point.col * cellWidth,
          baseY = point.row * rowHeight,
          dx = baseX - mouseX,
          dy = baseY - mouseY;
        const distance = Math.sqrt(dx * dx + dy * dy),
          repulsion = distance < 160 ? ((160 - distance) / 160) * 7 : 0;
        return {
          x:
            baseX +
            Math.sin(time * point.speed * 70 + point.phase) * point.amplitude +
            (distance > 0 ? (dx / distance) * repulsion : 0),
          y:
            baseY +
            Math.cos(time * point.speed * 70 + point.phase) * point.amplitude +
            (distance > 0 ? (dy / distance) * repulsion : 0),
        };
      });
      for (let row = 0; row <= rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const first = positions[row * stride + col],
            second = positions[row * stride + col + 1];
          const alpha =
            Math.sin(
              ((first.y + second.y) / 2 / height) * Math.PI - time * 0.9,
            ) *
              0.013 +
            0.018;
          context.beginPath();
          context.moveTo(first.x, first.y);
          context.lineTo(second.x, second.y);
          context.strokeStyle = `rgba(200,241,53,${Math.max(0, alpha)})`;
          context.lineWidth = 0.5;
          context.stroke();
        }
      }
      for (let col = 0; col <= cols; col += 1) {
        for (let row = 0; row < rows; row += 1) {
          const first = positions[row * stride + col],
            second = positions[(row + 1) * stride + col];
          const alpha =
            Math.sin(
              ((first.x + second.x) / 2 / width) * Math.PI - time * 0.6,
            ) *
              0.01 +
            0.015;
          context.beginPath();
          context.moveTo(first.x, first.y);
          context.lineTo(second.x, second.y);
          context.strokeStyle = `rgba(200,241,53,${Math.max(0, alpha)})`;
          context.lineWidth = 0.5;
          context.stroke();
        }
      }
      points.forEach((point, index) => {
        const current = positions[index],
          glow = 0.06 + Math.sin(time * point.speed * 120 + point.phase) * 0.04;
        context.beginPath();
        context.arc(current.x, current.y, 1.1, 0, Math.PI * 2);
        context.fillStyle = `rgba(200,241,53,${glow})`;
        context.fill();
      });
      const scanlineY = (time * 36) % height,
        gradient = context.createLinearGradient(
          0,
          scanlineY - 70,
          0,
          scanlineY + 70,
        );
      gradient.addColorStop(0, "rgba(200,241,53,0)");
      gradient.addColorStop(0.5, "rgba(200,241,53,0.022)");
      gradient.addColorStop(1, "rgba(200,241,53,0)");
      context.fillStyle = gradient;
      context.fillRect(0, scanlineY - 70, width, 140);
      const vignette = context.createRadialGradient(
        width / 2,
        height / 2,
        height * 0.2,
        width / 2,
        height / 2,
        height * 0.85,
      );
      vignette.addColorStop(0, "rgba(8,9,10,0)");
      vignette.addColorStop(1, "rgba(8,9,10,0.55)");
      context.fillStyle = vignette;
      context.fillRect(0, 0, width, height);
      animationFrame = window.requestAnimationFrame(draw);
    };
    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
}

export default AnimatedBackground;
