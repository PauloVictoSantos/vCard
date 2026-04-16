"use client";
import type { Employee } from "@/lib/employees";
import { PrefeituraCard } from "./cards/PrefeituraCard";
import { CorporateCard } from "./cards/CorporateCard";
import { TechCard } from "./cards/TechCard";
import { AuroraCard } from "./cards/AuroraCard";
import { ShodweCard } from "./cards/ShodweCard";

export function VCardRouter({ employee }: { employee: Employee }) {
  switch (employee.design) {
    case "corporate": return <CorporateCard employee={employee} />;
    case "tech":      return <TechCard employee={employee} />;
    case "aurora":    return <AuroraCard employee={employee} />;
    case "shodwe":    return <ShodweCard employee={employee} />;
    case "prefeitura":
    default:          return <PrefeituraCard employee={employee} />;
  }
}
