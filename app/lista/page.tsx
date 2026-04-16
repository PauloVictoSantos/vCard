"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { listEmployees, deleteEmployee, type Employee } from "@/lib/employees";

export default function ListaPage() {
  const [emps, setEmps] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const refresh = async () => { setLoading(true); setEmps(await listEmployees()); setLoading(false); };
  useEffect(() => { refresh(); }, []);
  const del = async (id: string) => { if (!confirm("Excluir este cartão?")) return; await deleteEmployee(id); refresh(); };

  return (
    <main className="min-h-[100dvh] bg-gradient-to-br from-blue-50 via-white to-blue-100/60">
      <header className="border-b border-blue-100 bg-white/70 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-3xl mx-auto px-5 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-blue-950"><div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-700 to-blue-950 flex items-center justify-center text-white font-black text-sm">vC</div><span className="font-bold text-sm">vCard PMPF</span></Link>
          <Link href="/criar" className="text-xs font-semibold px-4 py-2 rounded-lg bg-blue-900 text-white hover:bg-blue-800">+ Novo</Link>
        </div>
      </header>
      <div className="max-w-3xl mx-auto px-5 py-10">
        <h1 className="text-3xl font-bold text-blue-950 tracking-tight">Cartões salvos</h1>
        <p className="text-sm text-blue-700/70 mt-1.5">{loading ? "Carregando..." : `${emps.length} cartão(s)`}</p>
        {loading && <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-blue-300 border-t-blue-700 rounded-full animate-spin"/></div>}
        {!loading && emps.length === 0 && (
          <div className="bg-white rounded-3xl border border-blue-100 p-12 text-center mt-6">
            <h2 className="text-lg font-bold text-blue-950 mb-1">Nenhum cartão</h2>
            <p className="text-sm text-blue-700/60 mb-5">Crie o primeiro vCard</p>
            <Link href="/criar" className="inline-flex h-11 px-6 rounded-xl bg-blue-900 text-white font-semibold text-sm hover:bg-blue-800 items-center">Criar</Link>
          </div>
        )}
        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          {emps.map((e, i) => (
            <motion.div key={e.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.05}} className="bg-white rounded-2xl border border-blue-100 p-4 hover:shadow-lg hover:border-blue-300 transition-all">
              <div className="flex items-start gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={e.photoUrl} alt={e.name} className="w-14 h-14 rounded-full object-cover border-2 border-blue-100"/>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-blue-950 text-sm truncate">{e.name}</h3>
                  <p className="text-xs text-blue-700/70 truncate">{e.department}</p>
                  <p className="text-xs text-blue-600 mt-0.5 font-medium">{e.role} · {e.phone}</p>
                  <span className="inline-block mt-1 text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded">{e.design}</span>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Link href={`/card/${e.id}`} target="_blank" className="flex-1 h-9 rounded-lg bg-blue-900 text-white text-xs font-semibold hover:bg-blue-800 flex items-center justify-center">Ver</Link>
                <button onClick={() => del(e.id)} className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 hover:bg-red-50 hover:text-red-600 flex items-center justify-center" aria-label="Excluir">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-2 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L5 6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
