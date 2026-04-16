"use client";
import { motion } from "framer-motion";
import type { Employee } from "@/lib/employees";
import { CardHeader } from "@/components/CardHeader";
import { ContactSection } from "@/components/ContactSection";

export function AuroraCard({ employee }: { employee: Employee }) {
  return (
    <div className="relative w-full min-h-[100dvh] bg-white overflow-hidden flex flex-col">
      <div className="relative bg-[#166534] pt-6 pb-24">
        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 320 60" preserveAspectRatio="none" aria-hidden fill="none">
          <motion.path d="M0 60 V40 H20 V20 H30 V35 H50 V10 H70 V30 H90 V25 H120 V15 H140 V30 H160 V5 H180 V25 H200 V20 H230 V35 H260 V15 H290 V30 H320 V60 Z" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.5" fill="transparent" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:2}}/>
          {[[25,28],[60,22],[100,30],[150,18],[190,14],[240,25],[280,22]].map(([x,y],i)=>(<motion.rect key={i} x={x} y={y} width="2" height="2" fill="#fff" animate={{opacity:[0,1,0.3,1]}} transition={{duration:3,delay:i*0.3,repeat:Infinity}}/>))}
        </svg>
        <div className="relative z-10">
          <CardHeader employee={employee} textColor="text-white" subColor="text-white/90"/>
        </div>
      </div>
      <motion.div initial={{scale:0.7,opacity:0}} animate={{scale:1,opacity:1}} transition={{delay:0.35,type:"spring"}} className="relative z-20 mx-auto -mt-16 rounded-full border-[5px] border-[#166534] bg-white shadow-md">
        <div className="relative h-32 w-32 overflow-hidden rounded-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={employee.photoUrl} alt={employee.name} className="w-full h-full object-cover"/>
        </div>
      </motion.div>
      <div className="relative z-10 flex flex-col items-center px-5 pt-4 pb-10">
        <h2 className="text-2xl font-bold text-[#166534] text-center">{employee.name}</h2>
        <div className="mt-1 flex items-center gap-2">
          <span className="h-px w-6 bg-[#166534]"/><span className="text-[11px] font-semibold uppercase tracking-wider text-[#166534]">{employee.role}</span><span className="h-px w-6 bg-[#166534]"/>
        </div>
        <div className="w-full max-w-md flex flex-col items-center">
          <ContactSection employee={employee} designId="aurora"/>
        </div>
      </div>
    </div>
  );
}
