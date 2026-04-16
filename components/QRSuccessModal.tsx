"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import type { Employee } from "@/lib/employees";
import { QRCodeWithLogo, generateQRPng } from "./QRCodeWithLogo";

export function QRSuccessModal({ employee, onClose }: { employee: Employee | null; onClose: () => void }) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => { if (employee && typeof window !== "undefined") setUrl(`${window.location.origin}/card/${employee.id}`); }, [employee]);
  if (!employee) return null;

  const download = async () => {
    const d = await generateQRPng(url); const a = document.createElement("a"); a.href = d; a.download = `qr-${employee.name.replace(/\s+/g, "_")}.png`; a.click();
  };
  const copy = async () => { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); };

  return (
    <AnimatePresence>
      <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-blue-950/70 backdrop-blur-sm" onClick={onClose}>
        <motion.div initial={{scale:0.9,y:20}} animate={{scale:1,y:0}} exit={{scale:0.9,y:20}} transition={{type:"spring",duration:0.5}} onClick={(e) => e.stopPropagation()} className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="relative bg-gradient-to-br from-blue-700 via-blue-800 to-blue-950 px-6 pt-8 pb-12 text-center">
            <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white" aria-label="Fechar">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <div className="w-14 h-14 mx-auto rounded-full bg-white/15 backdrop-blur flex items-center justify-center mb-3">
              <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h2 className="text-xl font-bold text-white">Cartão criado!</h2>
            <p className="text-xs text-blue-200 mt-1">{employee.name}</p>
          </div>
          <div className="px-6 -mt-8 relative z-10 flex justify-center">
            <div className="bg-white p-5 rounded-2xl shadow-xl border border-blue-100">
              {url && <QRCodeWithLogo value={url} size={200}/>}
            </div>
          </div>
          <div className="px-6 pt-5 pb-6">
            <p className="text-center text-xs text-blue-700/80 mb-4">Escaneie ou compartilhe o link</p>
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-blue-50 border border-blue-100 mb-4">
              <span className="text-xs text-blue-900 font-medium truncate flex-1">{url}</span>
            </div>
            <div className="flex flex-col gap-2">
              <button onClick={download} className="w-full h-12 rounded-xl bg-blue-900 text-white font-semibold text-sm hover:bg-blue-800 transition-colors flex items-center justify-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
                Baixar QR Code (PNG)
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={copy} className="h-11 rounded-xl bg-blue-100 text-blue-900 font-semibold text-xs hover:bg-blue-200 transition-colors flex items-center justify-center gap-1.5">
                  {copied ? "Copiado!" : "Copiar link"}
                </button>
                <Link href={`/card/${employee.id}`} target="_blank" className="h-11 rounded-xl bg-blue-100 text-blue-900 font-semibold text-xs hover:bg-blue-200 transition-colors flex items-center justify-center gap-1.5">Ver cartão</Link>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
