export const DEPARTMENTS = [
  "Gabinete do Prefeito",
  "Secretaria Municipal de Administração - SEMAD",
  "Secretaria Municipal de Planejamento e Finanças - SEMPLAF",
  "Secretaria Municipal de Educação - SEMED",
  "Secretaria Municipal de Saúde - SEMSA",
  "Secretaria Municipal de Assistência Social - SEMAS",
  "Secretaria Municipal de Obras e Serviços Públicos - SEMOSP",
  "Secretaria Municipal de Meio Ambiente - SEMMA",
  "Secretaria Municipal de Cultura, Turismo, Esporte e Lazer - SEMCTEL",
  "Secretaria Municipal de Produção Rural - SEMPROR",
  "Procuradoria Geral do Município - PGM",
  "Controladoria Geral do Município - CGM",
] as const;

export const DESIGNS = [
  { id: "prefeitura", label: "Prefeitura", desc: "Triângulos azuis clássico" },
  { id: "corporate", label: "Corporativo", desc: "Ondas azuis moderno" },
  { id: "tech", label: "Tech Circuit", desc: "Circuito escuro futurista" },
  { id: "aurora", label: "Aurora", desc: "Verde com skyline" },
  { id: "shodwe", label: "Institucional", desc: "Formas geométricas verdes" },
] as const;

export type DesignId = (typeof DESIGNS)[number]["id"];
