"use client";
import { useEffect, useRef, useState } from "react";
import QRCodeLib from "qrcode";
import { PMPF_LOGO_DATA_URL } from "@/lib/logo";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => res(i); i.onerror = rej; i.src = src; });
}

function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

export async function drawQRWithLogo(value: string, size: number, logoSize = 0.22) {
  const canvas = document.createElement("canvas"); canvas.width = size; canvas.height = size;
  await QRCodeLib.toCanvas(canvas, value, { errorCorrectionLevel: "H", margin: 2, width: size, color: { dark: "#0a1240", light: "#ffffff" } });
  const ctx = canvas.getContext("2d"); if (!ctx) return canvas;
  const ls = Math.floor(size * logoSize), lx = (size - ls) / 2, ly = (size - ls) / 2, p = Math.floor(ls * 0.08), r = Math.floor(ls * 0.18);
  ctx.fillStyle = "#ffffff"; roundedRect(ctx, lx - p, ly - p, ls + p * 2, ls + p * 2, r); ctx.fill();
  try { const img = await loadImage(PMPF_LOGO_DATA_URL); ctx.drawImage(img, lx, ly, ls, ls); } catch {}
  return canvas;
}

export function QRCodeWithLogo({ value, size = 220 }: { value: string; size?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ok, setOk] = useState(false);
  useEffect(() => {
    let c = false; setOk(false);
    drawQRWithLogo(value, size).then((cv) => { if (c || !ref.current) return; const ctx = ref.current.getContext("2d"); if (!ctx) return; ref.current.width = cv.width; ref.current.height = cv.height; ctx.drawImage(cv, 0, 0); setOk(true); });
    return () => { c = true; };
  }, [value, size]);
  return <canvas ref={ref} width={size} height={size} style={{ width: size, height: size, opacity: ok ? 1 : 0, transition: "opacity 0.2s" }}/>;
}

export async function generateQRPng(value: string, size = 1024) {
  return (await drawQRWithLogo(value, size)).toDataURL("image/png");
}
