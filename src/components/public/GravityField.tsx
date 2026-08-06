import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  hueShift: number;
};

type GravityFieldProps = {
  className?: string;
  count?: number;
  strength?: number;
};

export function GravityField({
  className = "",
  count = 90,
  strength = 0.075,
}: GravityFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      return;
    }

    const canvasElement = canvasRef.current;
    if (!canvasElement) return;

    const drawingContext = canvasElement.getContext("2d");
    if (!drawingContext) return;

    const canvas: HTMLCanvasElement = canvasElement;
    const context: CanvasRenderingContext2D = drawingContext;

    let width = 0;
    let height = 0;
    let dpr = 1;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      particlesRef.current = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        size: 1.2 + Math.random() * 2.8,
        hueShift: index % 3,
      }));
    }

    function handlePointerMove(event: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = event.clientX - rect.left;
      mouseRef.current.y = event.clientY - rect.top;
      mouseRef.current.active =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
    }

    function handlePointerLeave() {
      mouseRef.current.active = false;
    }

    function drawParticle(particle: Particle) {
      const gradient = context.createRadialGradient(
        particle.x,
        particle.y,
        0,
        particle.x,
        particle.y,
        particle.size * 6
      );

      if (particle.hueShift === 0) {
        gradient.addColorStop(0, "rgba(103, 232, 249, 0.95)");
        gradient.addColorStop(1, "rgba(103, 232, 249, 0)");
      } else if (particle.hueShift === 1) {
        gradient.addColorStop(0, "rgba(232, 121, 249, 0.9)");
        gradient.addColorStop(1, "rgba(232, 121, 249, 0)");
      } else {
        gradient.addColorStop(0, "rgba(139, 92, 246, 0.9)");
        gradient.addColorStop(1, "rgba(139, 92, 246, 0)");
      }

      context.beginPath();
      context.fillStyle = gradient;
      context.arc(particle.x, particle.y, particle.size * 6, 0, Math.PI * 2);
      context.fill();
    }

    function drawConnection(a: Particle, b: Particle) {
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 130) return;

      const alpha = 1 - distance / 130;
      context.beginPath();
      context.strokeStyle = `rgba(103, 232, 249, ${alpha * 0.16})`;
      context.lineWidth = 1;
      context.moveTo(a.x, a.y);
      context.lineTo(b.x, b.y);
      context.stroke();
    }

    function animate() {
      context.clearRect(0, 0, width, height);

      const particles = particlesRef.current;
      const mouse = mouseRef.current;
      const gravityX = mouse.active ? mouse.x : width * 0.68;
      const gravityY = mouse.active ? mouse.y : height * 0.42;

      context.fillStyle = "rgba(5, 5, 16, 0.08)";
      context.fillRect(0, 0, width, height);

      for (const particle of particles) {
        const dx = gravityX - particle.x;
        const dy = gravityY - particle.y;
        const distanceSq = Math.max(dx * dx + dy * dy, 1200);
        const distance = Math.sqrt(distanceSq);

        const force = strength * (mouse.active ? 1.85 : 0.7);
        particle.vx += (dx / distance) * force;
        particle.vy += (dy / distance) * force;

        particle.vx *= 0.965;
        particle.vy *= 0.965;

        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < -40) particle.x = width + 40;
        if (particle.x > width + 40) particle.x = -40;
        if (particle.y < -40) particle.y = height + 40;
        if (particle.y > height + 40) particle.y = -40;
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j += 5) {
          drawConnection(particles[i], particles[j]);
        }
      }

      for (const particle of particles) {
        drawParticle(particle);
      }

      if (mouse.active) {
        const pulse = 26 + Math.sin(Date.now() * 0.006) * 8;

        context.beginPath();
        context.strokeStyle = "rgba(255, 255, 255, 0.22)";
        context.lineWidth = 1;
        context.arc(mouse.x, mouse.y, pulse, 0, Math.PI * 2);
        context.stroke();

        context.beginPath();
        context.strokeStyle = "rgba(103, 232, 249, 0.32)";
        context.arc(mouse.x, mouse.y, pulse * 1.75, 0, Math.PI * 2);
        context.stroke();
      }

      frameRef.current = requestAnimationFrame(animate);
    }

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);

      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [count, strength]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
