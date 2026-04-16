"use client";

import type { Employee } from "@/lib/employees";

/**
 * Cabeçalho padrão de todos os vCards:
 * Logo da PMPF + "PREFEITURA MUNICIPAL DE PRESIDENTE FIGUEIREDO" + nome da secretaria
 */
export function CardHeader({
  employee,
  textColor = "text-[#1e3a8a]",
  subColor = "text-[#1e3a8a]/80",
}: {
  employee: Employee;
  textColor?: string;
  subColor?: string;
}) {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Logo real da PMPF */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-pmpf.jpg"
        alt="Brasão PMPF"
        className="w-20 h-20 rounded-full object-cover shadow-lg border-2 border-white/30"
      />
      <p className={`mt-3 text-[11px] font-black uppercase tracking-wider ${textColor} text-center leading-tight px-4`}>
        PREFEITURA MUNICIPAL DE PRESIDENTE FIGUEIREDO
      </p>
      <p className={`mt-1 text-[9px] font-semibold uppercase tracking-wide ${subColor} text-center leading-tight px-4`}>
        {employee.department}
      </p>
    </div>
  );
}
