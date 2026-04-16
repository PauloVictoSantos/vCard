"use client";
import { motion } from "framer-motion";
import type { Employee } from "@/lib/employees";
import { CardHeader } from "@/components/CardHeader";
import { ContactSection } from "@/components/ContactSection";

export function TechCard({ employee }: { employee: Employee }) {
  return (
    <div className="relative w-full min-h-[100dvh] bg-[#050a2e] overflow-hidden flex flex-col">
      <svg className="absolute top-0 left-0 w-full" viewBox="0 0 320 140" aria-hidden fill="none">
        <motion.path d="M0 40 H80 L100 20 H200 L220 40 H320" stroke="#3b82f6" strokeWidth="2" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:1.5}}/>
        <motion.path d="M0 70 H60 L80 90 H160" stroke="#2563eb" strokeWidth="2" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:1.5,delay:0.3}}/>
        <motion.circle cx="80" cy="40" r="4" fill="#3b82f6" initial={{scale:0}} animate={{scale:1}} transition={{delay:1}}/>
        <motion.circle cx="200" cy="20" r="4" fill="#60a5fa" initial={{scale:0}} animate={{scale:1}} transition={{delay:1.2}}/>
      </svg>
      <div className="relative z-10 flex flex-col items-center px-5 pt-10 pb-10 max-w-md mx-auto w-full flex-1">
        <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}}>
          <CardHeader employee={employee} textColor="text-[#3b82f6]" subColor="text-white/60"/>
        </motion.div>
        <motion.div initial={{scale:0.7,opacity:0}} animate={{scale:1,opacity:1}} transition={{delay:0.3,type:"spring"}} className="relative mt-4">
          <motion.div className="absolute inset-0 rounded-full border-2 border-[#3b82f6]" style={{scale:1.12}} animate={{scale:[1.12,1.18,1.12],opacity:[0.8,0.4,0.8]}} transition={{duration:2.5,repeat:Infinity}}/>
          <div className="relative h-32 w-32 overflow-hidden rounded-full border-[5px] border-[#1e40af]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={employee.photoUrl} alt={employee.name} className="w-full h-full object-cover"/>
          </div>
        </motion.div>
        <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.45}} className="mt-5 text-center">
          <h2 className="text-2xl font-black uppercase tracking-wider text-white">{employee.name}</h2>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80 mt-1">{employee.role}</p>
        </motion.div>
        <div className="mt-4 flex w-full items-center gap-1.5">
          {["#1e40af","#2563eb","#3b82f6","#60a5fa","#22d3ee","#0ea5e9"].map((c,i)=>(<motion.div key={i} initial={{scaleX:0}} animate={{scaleX:1}} transition={{delay:0.6+i*0.08}} style={{backgroundColor:c,transformOrigin:"left"}} className="h-1.5 flex-1 rounded-full"/>))}
        </div>
        <ContactSection employee={employee} designId="tech"/>
      </div>
    </div>
  );
}
