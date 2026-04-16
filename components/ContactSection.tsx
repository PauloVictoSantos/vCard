"use client";

import type { Employee } from "@/lib/employees";

// === ÍCONES SVG ===
export function WhatsappIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (<svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M17.6 6.3A8 8 0 0 0 4.2 15l-1 3.7 3.8-1A8 8 0 1 0 17.6 6.3Zm-5.6 12.4a6.6 6.6 0 0 1-3.4-.9l-.2-.1-2.3.6.6-2.2-.2-.2a6.6 6.6 0 1 1 5.5 2.8Zm3.7-5c-.2-.1-1.2-.6-1.4-.7-.2-.1-.3-.1-.5.1l-.6.8c-.1.1-.2.2-.4.1a5.4 5.4 0 0 1-2.7-2.4c-.2-.4.2-.3.6-1 .1-.2 0-.3 0-.4l-.7-1.6c-.1-.4-.3-.3-.5-.3h-.4a.9.9 0 0 0-.6.3 2.6 2.6 0 0 0-.8 1.9 4.5 4.5 0 0 0 .9 2.4 10 10 0 0 0 3.9 3.4c1.4.6 2 .7 2.7.6a2.4 2.4 0 0 0 1.6-1.1 2 2 0 0 0 .1-1.1c-.1-.1-.2-.2-.4-.3Z"/></svg>);
}
export function PinIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (<svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>);
}
export function MailIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (<svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"/></svg>);
}
export function InstaIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (<svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.8.1a6.6 6.6 0 0 1 2.2.4 4.5 4.5 0 0 1 2.3 2.3 6.6 6.6 0 0 1 .4 2.2c0 1.2.1 1.6.1 4.8s0 3.6-.1 4.8a6.6 6.6 0 0 1-.4 2.2 4.5 4.5 0 0 1-2.3 2.3 6.6 6.6 0 0 1-2.2.4c-1.2 0-1.6.1-4.8.1s-3.6 0-4.8-.1a6.6 6.6 0 0 1-2.2-.4 4.5 4.5 0 0 1-2.3-2.3 6.6 6.6 0 0 1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8a6.6 6.6 0 0 1 .4-2.2A4.5 4.5 0 0 1 5 2.7a6.6 6.6 0 0 1 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 3.3a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm0 10.7a4.2 4.2 0 1 1 0-8.4 4.2 4.2 0 0 1 0 8.4Zm6.8-11a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"/></svg>);
}
export function GlobeIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (<svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm7.9 9h-3a15.6 15.6 0 0 0-1-5 8 8 0 0 1 4 5Zm-7.9-7c.9 0 2.2 2.5 2.6 7H9.4c.4-4.5 1.7-7 2.6-7ZM4.1 13h3a15.6 15.6 0 0 0 1 5 8 8 0 0 1-4-5Zm3-2h-3a8 8 0 0 1 4-5 15.6 15.6 0 0 0-1 5Zm4.9 9c-.9 0-2.2-2.5-2.6-7h5.2c-.4 4.5-1.7 7-2.6 7Zm4.9-2a15.6 15.6 0 0 0 1-5h3a8 8 0 0 1-4 5Z"/></svg>);
}

// === BOTÕES DE AÇÃO PADRÃO (TODOS os designs usam) ===
type Theme = {
  pillBg: string;       // bg dos botões pílula (whatsapp/maps)
  pillText: string;     // texto dos botões pílula
  pillBorder: string;   // borda dos botões pílula
  pillHover: string;    // hover dos pílulas
  iconBg: string;       // bg dos ícones circulares (email/insta/portals)
  iconText: string;     // cor do ícone
  hintBg: string;       // fundo do "CLIQUE NOS ÍCONES"
  hintText: string;     // texto do "CLIQUE NOS ÍCONES"
  hintBorder: string;   // borda do hint
};

export const THEMES: Record<string, Theme> = {
  prefeitura: { pillBg: "bg-white/80", pillText: "text-[#1e3a8a]", pillBorder: "border-[#1e3a8a]", pillHover: "hover:bg-[#1e3a8a] hover:text-white", iconBg: "bg-gradient-to-br from-blue-500 to-blue-700", iconText: "text-white", hintBg: "bg-white/90", hintText: "text-[#1e3a8a]", hintBorder: "border-[#1e3a8a]" },
  corporate:  { pillBg: "bg-white/80", pillText: "text-[#1d4ed8]", pillBorder: "border-[#1d4ed8]", pillHover: "hover:bg-[#1d4ed8] hover:text-white", iconBg: "bg-gradient-to-br from-blue-500 to-blue-700", iconText: "text-white", hintBg: "bg-white/90", hintText: "text-[#1d4ed8]", hintBorder: "border-[#1d4ed8]" },
  tech:       { pillBg: "bg-[#1e40af]/30", pillText: "text-white", pillBorder: "border-[#3b82f6]/50", pillHover: "hover:bg-[#3b82f6] hover:text-white", iconBg: "bg-gradient-to-br from-blue-600 to-blue-900", iconText: "text-white", hintBg: "bg-[#1e40af]/30", hintText: "text-white", hintBorder: "border-[#3b82f6]/50" },
  aurora:     { pillBg: "bg-white/80", pillText: "text-[#166534]", pillBorder: "border-[#166534]", pillHover: "hover:bg-[#166534] hover:text-white", iconBg: "bg-gradient-to-br from-green-500 to-green-700", iconText: "text-white", hintBg: "bg-white/90", hintText: "text-[#166534]", hintBorder: "border-[#166534]" },
  shodwe:     { pillBg: "bg-white/80", pillText: "text-[#1f6e3f]", pillBorder: "border-[#1f6e3f]", pillHover: "hover:bg-[#1f6e3f] hover:text-white", iconBg: "bg-gradient-to-br from-green-500 to-green-700", iconText: "text-white", hintBg: "bg-white/90", hintText: "text-[#1f6e3f]", hintBorder: "border-[#1f6e3f]" },
};

export function ContactSection({ employee, designId }: { employee: Employee; designId: string }) {
  const t = THEMES[designId] || THEMES.prefeitura;

  return (
    <>
      {/* Botões pílula principais */}
      <div className="w-full flex flex-col gap-2.5 mt-6">
        {employee.whatsapp && (
          <a href={employee.whatsapp.startsWith("http") ? employee.whatsapp : `https://wa.me/${employee.whatsapp.replace(/\D/g,"")}`} target="_blank" rel="noopener noreferrer"
            className={`group flex items-center gap-3 w-full rounded-2xl border-2 ${t.pillBorder} ${t.pillBg} backdrop-blur px-4 py-3.5 transition-all ${t.pillHover} hover:shadow-xl hover:scale-[1.02] active:scale-[0.99]`}>
            <span className={`flex items-center justify-center w-9 h-9 rounded-full ${t.iconBg} ${t.iconText} shrink-0 transition-colors group-hover:bg-white group-hover:text-current`}><WhatsappIcon /></span>
            <span className={`font-bold tracking-wider text-[13px] ${t.pillText} group-hover:text-inherit uppercase flex-1 text-center pr-9`}>TIRE SUAS DÚVIDAS</span>
          </a>
        )}
        {employee.mapsUrl && (
          <a href={employee.mapsUrl} target="_blank" rel="noopener noreferrer"
            className={`group flex items-center gap-3 w-full rounded-2xl border-2 ${t.pillBorder} ${t.pillBg} backdrop-blur px-4 py-3.5 transition-all ${t.pillHover} hover:shadow-xl hover:scale-[1.02] active:scale-[0.99]`}>
            <span className={`flex items-center justify-center w-9 h-9 rounded-full ${t.iconBg} ${t.iconText} shrink-0 transition-colors group-hover:bg-white group-hover:text-current`}><PinIcon /></span>
            <span className={`font-bold tracking-wider text-[13px] ${t.pillText} group-hover:text-inherit uppercase flex-1 text-center pr-9`}>COMO CHEGAR</span>
          </a>
        )}
      </div>

      {/* Ícones circulares com labels */}
      <div className="mt-6 grid grid-cols-4 gap-3 w-full justify-items-center">
        {employee.email && <SocialCircle href={`mailto:${employee.email}`} label="E-MAIL" icon={<MailIcon />} theme={t} />}
        {employee.instagram && <SocialCircle href={employee.instagram.startsWith("http") ? employee.instagram : `https://instagram.com/${employee.instagram.replace("@","")}`} label="INSTAGRAM" icon={<InstaIcon />} theme={t} />}
        {employee.websitePmpf && <SocialCircle href={employee.websitePmpf} label="WEBSITE PORTAL PMPF" icon={<GlobeIcon />} theme={t} />}
        {employee.websiteNfse && <SocialCircle href={employee.websiteNfse} label="PORTAL NFS-E CONTRIBUINTE" icon={<GlobeIcon />} theme={t} />}
      </div>

      {/* Hint */}
      <div className={`mt-6 px-6 py-2 border-2 ${t.hintBorder} rounded-md ${t.hintBg}`}>
        <p className={`text-xs font-black ${t.hintText} tracking-widest`}>CLIQUE NOS ÍCONES</p>
      </div>
    </>
  );
}

function SocialCircle({ href, label, icon, theme }: { href: string; label: string; icon: React.ReactNode; theme: Theme }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group">
      <span className={`flex items-center justify-center w-14 h-14 rounded-full ${theme.iconBg} ${theme.iconText} shadow-lg transition-all group-hover:scale-110 group-hover:shadow-xl`}>{icon}</span>
      <span className={`text-[9px] font-bold tracking-wider ${theme.hintText} underline underline-offset-2 text-center leading-tight max-w-[80px] mt-2`}>{label}</span>
    </a>
  );
}
