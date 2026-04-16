"use client";
import { motion } from "framer-motion";
import type { Employee } from "@/lib/employees";
import { CardHeader } from "@/components/CardHeader";
import { ContactSection } from "@/components/ContactSection";

export function CorporateCard({ employee }: { employee: Employee }) {
  return (
    <div className="relative w-full min-h-[100dvh] bg-[#f4f5f7] overflow-hidden flex flex-col">
      <svg className="absolute top-0 left-0 w-full" viewBox="0 0 320 230" preserveAspectRatio="none" aria-hidden>
        <polygon points="0,0 320,0 320,130 0,180" fill="#1d4ed8"/>
        <polygon points="0,0 220,0 40,160 0,140" fill="#2563eb"/>
        <polygon points="200,0 320,0 320,100 180,140" fill="#3b82f6" opacity="0.85"/>
      </svg>
      <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 320 120" preserveAspectRatio="none" aria-hidden>
        <polygon points="0,120 0,60 320,40 320,120" fill="#1d4ed8"/>
        <polygon points="0,120 0,80 180,120" fill="#3b82f6"/>
        <polygon points="240,120 320,70 320,120" fill="#60a5fa"/>
      </svg>
      <div className="relative z-10 flex flex-col items-center px-5 pt-6 pb-10 max-w-md mx-auto w-full flex-1">
        <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}}>
          <CardHeader employee={employee} textColor="text-white" subColor="text-white/90"/>
        </motion.div>
        <motion.div initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}} transition={{delay:0.3,type:"spring"}} className="mt-4 rounded-full border-[6px] border-white bg-white shadow-xl">
          <div className="relative h-32 w-32 overflow-hidden rounded-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={employee.photoUrl} alt={employee.name} className="w-full h-full object-cover"/>
          </div>
        </motion.div>
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}} className="mt-6 text-center">
          <h2 className="text-2xl font-extrabold uppercase tracking-wide text-[#0f172a]">{employee.name}</h2>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1d4ed8] mt-1">{employee.role}</p>
        </motion.div>
        <ContactSection employee={employee} designId="corporate"/>
      </div>
    </div>
  );
}
