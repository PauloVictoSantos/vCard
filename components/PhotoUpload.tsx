"use client";
import { useRef, useState } from "react";

export function PhotoUpload({ value, onChange }: { value: string; onChange: (d: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);

  const handle = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        const M = 800;
        let { width: w, height: h } = img;
        if (w > h && w > M) { h = (h * M) / w; w = M; } else if (h > M) { w = (w * M) / h; h = M; }
        c.width = w; c.height = h;
        c.getContext("2d")!.drawImage(img, 0, 0, w, h);
        onChange(c.toDataURL("image/jpeg", 0.85));
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <label className="block text-xs font-bold text-blue-950 mb-2 tracking-wide uppercase">Foto do servidor</label>
      <div onClick={() => ref.current?.click()} onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); if (e.dataTransfer.files[0]) handle(e.dataTransfer.files[0]); }}
        className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all overflow-hidden ${drag ? "border-blue-500 bg-blue-50" : value ? "border-blue-300 bg-blue-50/40" : "border-blue-200 bg-blue-50/20 hover:border-blue-400"}`} style={{ aspectRatio: "1" }}>
        {value ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt="Preview" className="w-full h-full object-cover"/>
            <div className="absolute inset-0 bg-blue-950/0 hover:bg-blue-950/40 transition-colors flex items-center justify-center opacity-0 hover:opacity-100">
              <span className="text-white text-sm font-semibold bg-blue-900/80 px-4 py-2 rounded-lg">Trocar</span>
            </div>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-blue-600 p-4">
            <svg className="w-10 h-10 mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            <p className="text-xs font-semibold text-center">Clique ou arraste</p>
          </div>
        )}
      </div>
      <input ref={ref} type="file" accept="image/*" className="hidden" onChange={(e) => { if (e.target.files?.[0]) handle(e.target.files[0]); }}/>
    </div>
  );
}
