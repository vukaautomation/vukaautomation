"use client";

import { useRef, useEffect, useCallback } from "react";

interface GlobeMarker {
  lat: number;
  lng: number;
  label?: string;
  labelOffset?: [number, number];
  labelAlign?: "left" | "right" | "center";
}

interface GlobeProps {
  className?: string;
  size?: number;
  dotColor?: string;
  arcColor?: string;
  markerColor?: string;
  autoRotateSpeed?: number;
  connections?: { from: [number, number]; to: [number, number] }[];
  markers?: GlobeMarker[];
}

const DEFAULT_MARKERS: GlobeMarker[] = [
  { lat: -26.2041, lng: 28.0473, label: "Johannesburg", labelOffset: [-20, 0], labelAlign: "right" },
  { lat: -33.9249, lng: 18.4241, label: "Cape Town", labelOffset: [-14, 14], labelAlign: "right" },
  { lat: -29.8587, lng: 31.0218, label: "Durban", labelOffset: [22, 18], labelAlign: "left" },
  { lat: -25.7479, lng: 28.2293, label: "Pretoria", labelOffset: [-18, -16], labelAlign: "right" },
  {
    lat: -33.9608,
    lng: 25.6022,
    label: "Gqeberha (Port Elizabeth)",
    labelOffset: [4, 34],
    labelAlign: "left",
  },
  { lat: -29.0852, lng: 26.1596, label: "Bloemfontein", labelOffset: [-18, 12], labelAlign: "right" },
  { lat: -33.0292, lng: 27.8546, label: "East London", labelOffset: [16, 20], labelAlign: "left" },
  { lat: -29.6006, lng: 30.3794, label: "Pietermaritzburg", labelOffset: [22, 2], labelAlign: "left" },
  { lat: -23.9045, lng: 29.4689, label: "Polokwane", labelOffset: [8, -14], labelAlign: "left" },
  {
    lat: -25.4753,
    lng: 30.9694,
    label: "Mbombela (Nelspruit)",
    labelOffset: [16, -6],
    labelAlign: "left",
  },
];

const DEFAULT_CONNECTIONS: { from: [number, number]; to: [number, number] }[] = [
  { from: [-26.2041, 28.0473], to: [-33.9249, 18.4241] }, // Johannesburg -> Cape Town
  { from: [-26.2041, 28.0473], to: [-29.8587, 31.0218] }, // Johannesburg -> Durban
  { from: [-25.7479, 28.2293], to: [-23.9045, 29.4689] }, // Pretoria -> Polokwane
  { from: [-25.7479, 28.2293], to: [-25.4753, 30.9694] }, // Pretoria -> Mbombela
  { from: [-26.2041, 28.0473], to: [-29.0852, 26.1596] }, // Johannesburg -> Bloemfontein
  { from: [-29.0852, 26.1596], to: [-33.9608, 25.6022] }, // Bloemfontein -> Gqeberha
  { from: [-29.6006, 30.3794], to: [-33.0292, 27.8546] }, // Pietermaritzburg -> East London
  { from: [-33.9249, 18.4241], to: [-33.9608, 25.6022] }, // Cape Town -> Gqeberha
];

function latLngToXYZ(
  lat: number,
  lng: number,
  radius: number
): [number, number, number] {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = (lng * Math.PI) / 180;
  return [
    radius * Math.sin(phi) * Math.sin(theta),
    -(radius * Math.cos(phi)),
    -(radius * Math.sin(phi) * Math.cos(theta)),
  ];
}

function rotateY(
  x: number,
  y: number,
  z: number,
  angle: number
): [number, number, number] {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [x * cos + z * sin, y, -x * sin + z * cos];
}

function rotateX(
  x: number,
  y: number,
  z: number,
  angle: number
): [number, number, number] {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [x, y * cos - z * sin, y * sin + z * cos];
}

function project(
  x: number,
  y: number,
  z: number,
  cx: number,
  cy: number,
  fov: number
): [number, number, number] {
  const scale = fov / (fov + z);
  return [x * scale + cx, y * scale + cy, z];
}

export function InteractiveGlobe({
  className,
  size = 600,
  dotColor = "rgba(91, 141, 239, ALPHA)",
  arcColor = "rgba(43, 107, 243, 0.48)",
  markerColor = "rgba(43, 107, 243, 1)",
  autoRotateSpeed = 0.0012,
  connections = DEFAULT_CONNECTIONS,
  markers = DEFAULT_MARKERS,
}: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotYRef = useRef(-0.46);
  const rotXRef = useRef(-0.34);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    startRotY: number;
    startRotX: number;
  }>({ active: false, startX: 0, startY: 0, startRotY: 0, startRotX: 0 });
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);

  const dotsRef = useRef<[number, number, number][]>([]);

  useEffect(() => {
    const dots: [number, number, number][] = [];
    const numDots = 1200;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < numDots; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numDots);
      const x = Math.cos(theta) * Math.sin(phi);
      const y = Math.cos(phi);
      const z = Math.sin(theta) * Math.sin(phi);
      dots.push([x, y, z]);
    }
    dotsRef.current = dots;
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w === 0 || h === 0) return;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) * 0.42;
    const fov = 600;

    if (!dragRef.current.active) {
      rotYRef.current += autoRotateSpeed;
    }

    timeRef.current += 0.015;
    const time = timeRef.current;

    ctx.clearRect(0, 0, w, h);

    const glowGrad = ctx.createRadialGradient(cx, cy, radius * 0.8, cx, cy, radius * 1.5);
    glowGrad.addColorStop(0, "rgba(91, 141, 239, 0.1)");
    glowGrad.addColorStop(1, "rgba(91, 141, 239, 0)");
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(91, 141, 239, 0.18)";
    ctx.lineWidth = 1;
    ctx.stroke();

    const ry = rotYRef.current;
    const rx = rotXRef.current;

    const dots = dotsRef.current;
    for (let i = 0; i < dots.length; i++) {
      let [x, y, z] = dots[i];
      x *= radius;
      y *= radius;
      z *= radius;

      [x, y, z] = rotateY(x, y, z, ry);
      [x, y, z] = rotateX(x, y, z, rx);

      if (z > 0) continue;

      const [sx, sy] = project(x, y, z, cx, cy, fov);
      const depthAlpha = Math.max(0.12, 1 - (z + radius) / (2 * radius));
      const dotSize = 1.2 + depthAlpha * 0.9;

      ctx.beginPath();
      ctx.arc(sx, sy, dotSize, 0, Math.PI * 2);
      ctx.fillStyle = dotColor.replace("ALPHA", depthAlpha.toFixed(2));
      ctx.fill();
    }

    for (const conn of connections) {
      const [lat1, lng1] = conn.from;
      const [lat2, lng2] = conn.to;

      let [x1, y1, z1] = latLngToXYZ(lat1, lng1, radius);
      let [x2, y2, z2] = latLngToXYZ(lat2, lng2, radius);

      [x1, y1, z1] = rotateY(x1, y1, z1, ry);
      [x1, y1, z1] = rotateX(x1, y1, z1, rx);
      [x2, y2, z2] = rotateY(x2, y2, z2, ry);
      [x2, y2, z2] = rotateX(x2, y2, z2, rx);

      if (z1 > radius * 0.3 && z2 > radius * 0.3) continue;

      const [sx1, sy1] = project(x1, y1, z1, cx, cy, fov);
      const [sx2, sy2] = project(x2, y2, z2, cx, cy, fov);

      const midX = (x1 + x2) / 2;
      const midY = (y1 + y2) / 2;
      const midZ = (z1 + z2) / 2;
      const midLen = Math.sqrt(midX * midX + midY * midY + midZ * midZ) || 1;
      const arcHeight = radius * 1.12;
      const elevX = (midX / midLen) * arcHeight;
      const elevY = (midY / midLen) * arcHeight;
      const elevZ = (midZ / midLen) * arcHeight;
      const [scx, scy] = project(elevX, elevY, elevZ, cx, cy, fov);

      ctx.beginPath();
      ctx.moveTo(sx1, sy1);
      ctx.quadraticCurveTo(scx, scy, sx2, sy2);
      ctx.strokeStyle = arcColor;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      const t = (Math.sin(time * 1.2 + lat1 * 0.1) + 1) / 2;
      const tx = (1 - t) * (1 - t) * sx1 + 2 * (1 - t) * t * scx + t * t * sx2;
      const ty = (1 - t) * (1 - t) * sy1 + 2 * (1 - t) * t * scy + t * t * sy2;

      ctx.beginPath();
      ctx.arc(tx, ty, 2.3, 0, Math.PI * 2);
      ctx.fillStyle = markerColor;
      ctx.fill();
    }

    for (const marker of markers) {
      let [x, y, z] = latLngToXYZ(marker.lat, marker.lng, radius);
      [x, y, z] = rotateY(x, y, z, ry);
      [x, y, z] = rotateX(x, y, z, rx);

      if (z > radius * 0.1) continue;

      const [sx, sy] = project(x, y, z, cx, cy, fov);

      const pulse = Math.sin(time * 2 + marker.lat) * 0.5 + 0.5;
      ctx.beginPath();
      ctx.arc(sx, sy, 4.5 + pulse * 4.5, 0, Math.PI * 2);
      ctx.strokeStyle = markerColor.replace("1)", `${0.25 + pulse * 0.22})`);
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sx, sy, 3, 0, Math.PI * 2);
      ctx.fillStyle = markerColor;
      ctx.fill();

      if (marker.label) {
        const [ox, oy] = marker.labelOffset ?? [9, 3];
        const align = marker.labelAlign ?? "left";
        const lx = sx + ox;
        const ly = sy + oy;

        if (Math.hypot(ox, oy) > 12) {
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(lx - (align === "right" ? -4 : 4), ly);
          ctx.strokeStyle = "rgba(43, 107, 243, 0.35)";
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        ctx.font = "600 11px system-ui, -apple-system, sans-serif";
        ctx.textAlign = align;
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#1A2530";
        ctx.fillText(marker.label, lx, ly);
      }
    }

    animRef.current = requestAnimationFrame(draw);
  }, [dotColor, arcColor, markerColor, autoRotateSpeed, connections, markers]);

  useEffect(() => {
    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [draw]);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startRotY: rotYRef.current,
      startRotX: rotXRef.current,
    };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    rotYRef.current = dragRef.current.startRotY + dx * 0.005;
    rotXRef.current = Math.max(
      -1,
      Math.min(1, dragRef.current.startRotX + dy * 0.005)
    );
  }, []);

  const onPointerUp = useCallback(() => {
    dragRef.current.active = false;
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full cursor-grab active:cursor-grabbing ${className || ""}`}
      style={{ width: size, height: size }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    />
  );
}

export default InteractiveGlobe;
