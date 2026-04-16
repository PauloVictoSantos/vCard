"use client";
import { motion } from "framer-motion";
import type { Employee } from "@/lib/employees";
import { CardHeader } from "@/components/CardHeader";
import { ContactSection } from "@/components/ContactSection";

export function PrefeituraCard({ employee }: { employee: Employee }) {
  return (
    <div className="relative w-full min-h-[100dvh] bg-white overflow-hidden flex flex-col">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 568" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="pg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#1e3a8a"/><stop offset="100%" stopColor="#3b82f6"/></linearGradient>
          <linearGradient id="pg2" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stopColor="#3b82f6"/><stop offset="100%" stopColor="#60a5fa"/></linearGradient>
        </defs>
        <polygon points="0,0 110,0 0,80" fill="url(#pg1)"/><polygon points="0,0 50,0 0,50" fill="#60a5fa"/>
        <polygon points="320,0 230,0 320,70" fill="url(#pg2)"/>
        <polygon points="0,568 0,430 110,568" fill="url(#pg1)"/><polygon points="0,568 0,500 50,568" fill="#60a5fa"/>
        <polygon points="320,568 320,400 180,568" fill="url(#pg2)"/><polygon points="320,568 260,568 320,500" fill="#1e3a8a"/>
      </svg>
      <div className="relative z-10 flex flex-col items-center px-5 pt-6 pb-10 max-w-md mx-auto w-full flex-1">
        <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}}>
          <CardHeader employee={employee} textColor="text-[#1e3a8a]" subColor="text-[#1e3a8a]/80"/>
        </motion.div>
        <motion.div initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} transition={{delay:0.2,type:"spring"}} className="mt-4 border-[3px] border-[#1e3a8a] rounded-md p-1">
          <div className="relative h-36 w-36 overflow-hidden rounded-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={employee.photoUrl} alt={employee.name} className="w-full h-full object-cover"/>
          </div>
        </motion.div>
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.35}} className="mt-4 text-center">
          <h2 className="text-2xl font-black uppercase tracking-wide text-[#1e3a8a]">{employee.name}</h2>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1e3a8a]/80 mt-1">{employee.role}</p>
        </motion.div>
        <ContactSection employee={employee} designId="prefeitura"/>
      </div>
    </div>
  );
}
