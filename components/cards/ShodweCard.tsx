"use client";
import { motion } from "framer-motion";
import type { Employee } from "@/lib/employees";
import { CardHeader } from "@/components/CardHeader";
import { ContactSection } from "@/components/ContactSection";

export function ShodweCard({ employee }: { employee: Employee }) {
  return (
    <div className="relative w-full min-h-[100dvh] bg-[#f2f3ef] overflow-hidden flex flex-col">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 568" preserveAspectRatio="none" aria-hidden>
        <polygon points="0,0 120,0 0,90" fill="#1f6e3f"/>
        <motion.polygon points="0,0 60,0 0,60" fill="#4fb46f" animate={{x:[0,6,0]}} transition={{duration:4,repeat:Infinity}}/>
        <polygon points="320,0 220,0 320,140" fill="#4fb46f" opacity="0.9"/>
        <motion.polygon points="320,30 260,0 320,0" fill="#1f6e3f" animate={{y:[0,-4,0]}} transition={{duration:3,repeat:Infinity}}/>
        <polygon points="0,568 0,420 80,568" fill="#4fb46f"/>
        <polygon points="0,568 0,510 50,568" fill="#1f6e3f"/>
        <polygon points="320,568 320,440 200,568" fill="#1f6e3f" opacity="0.9"/>
        <motion.polygon points="320,568 280,568 320,520" fill="#4fb46f" animate={{x:[0,-4,0]}} transition={{duration:3.5,repeat:Infinity}}/>
      </svg>
      <div className="relative z-10 flex flex-col items-center px-5 pt-8 pb-10 max-w-md mx-auto w-full flex-1">
        <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}}>
          <CardHeader employee={employee} textColor="text-[#1f6e3f]" subColor="text-[#1f6e3f]/80"/>
        </motion.div>
        <motion.div initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} transition={{delay:0.3,type:"spring"}} className="mt-5 overflow-hidden rounded-xl border-[3px] border-[#1f6e3f] bg-white p-1">
          <div className="relative h-32 w-32 overflow-hidden rounded-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={employee.photoUrl} alt={employee.name} className="w-full h-full object-cover"/>
          </div>
        </motion.div>
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.45}} className="mt-5 text-center">
          <h2 className="text-2xl font-extrabold uppercase tracking-wide text-[#1f6e3f]">{employee.name}</h2>
          <p className="text-sm font-medium text-[#1f6e3f]/80 mt-1">{employee.role}</p>
        </motion.div>
        <ContactSection employee={employee} designId="shodwe"/>
      </div>
    </div>
  );
}
