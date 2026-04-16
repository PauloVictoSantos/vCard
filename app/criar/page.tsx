"use client";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { PhotoUpload } from "@/components/PhotoUpload";
import { QRSuccessModal } from "@/components/QRSuccessModal";
import { saveEmployee, formatPhone, type Employee } from "@/lib/employees";
import { DEPARTMENTS, DESIGNS, type DesignId } from "@/lib/departments";

// Links padrão da PMPF (pré-preenchidos)
const DEFAULTS = {
  whatsapp: "https://wa.me/5592999999999",
  mapsUrl: "https://maps.google.com/?q=Prefeitura+Municipal+Presidente+Figueiredo+AM",
  websitePmpf: "https://presidentefigueiredo.am.gov.br",
  websiteNfse: "https://nfse.presidentefigueiredo.am.gov.br",
  instagram: "https://instagram.com/prefeiturapmpf",
};

// Mini-preview dos designs (visual estilizado mostrando layout completo)
function DesignPreview({ id, selected }: { id: DesignId; selected: boolean }) {
  const configs: Record<string, { bg: string; header: string; accent: string; photo: string; shapes: React.ReactNode }> = {
    prefeitura: {
      bg: "bg-white", header: "text-[#1e3a8a]", accent: "#1e3a8a", photo: "rounded border-2 border-[#1e3a8a]",
      shapes: <><polygon points="0,0 22,0 0,16" fill="#1e3a8a"/><polygon points="0,0 10,0 0,10" fill="#60a5fa"/><polygon points="64,0 46,0 64,14" fill="#3b82f6"/><polygon points="0,114 0,86 22,114" fill="#1e3a8a"/><polygon points="64,114 64,80 36,114" fill="#3b82f6"/></>
    },
    corporate: {
      bg: "bg-[#f4f5f7]", header: "text-white", accent: "#1d4ed8", photo: "rounded-full border-4 border-white shadow",
      shapes: <><polygon points="0,0 64,0 64,26 0,36" fill="#1d4ed8"/><polygon points="0,0 44,0 8,32 0,28" fill="#2563eb"/><polygon points="40,0 64,0 64,20 36,28" fill="#3b82f6" opacity="0.85"/><polygon points="0,114 0,100 64,94 64,114" fill="#1d4ed8"/></>
    },
    tech: {
      bg: "bg-[#050a2e]", header: "text-[#3b82f6]", accent: "#3b82f6", photo: "rounded-full border-2 border-[#1e40af]",
      shapes: <><line x1="0" y1="8" x2="16" y2="8" stroke="#3b82f6" strokeWidth="1"/><line x1="16" y1="8" x2="20" y2="4" stroke="#3b82f6" strokeWidth="1"/><line x1="20" y1="4" x2="40" y2="4" stroke="#3b82f6" strokeWidth="1"/><circle cx="16" cy="8" r="1.5" fill="#3b82f6"/><circle cx="40" cy="4" r="1.5" fill="#60a5fa"/></>
    },
    aurora: {
      bg: "bg-white", header: "text-white", accent: "#166534", photo: "rounded-full border-2 border-[#166534]",
      shapes: <><rect x="0" y="0" width="64" height="38" fill="#166534"/><line x1="4" y1="36" x2="10" y2="28" stroke="#fff" strokeWidth="0.5" opacity="0.6"/><line x1="10" y1="28" x2="16" y2="32" stroke="#fff" strokeWidth="0.5" opacity="0.6"/><line x1="16" y1="32" x2="24" y2="24" stroke="#fff" strokeWidth="0.5" opacity="0.6"/><line x1="24" y1="24" x2="32" y2="30" stroke="#fff" strokeWidth="0.5" opacity="0.6"/><line x1="32" y1="30" x2="40" y2="22" stroke="#fff" strokeWidth="0.5" opacity="0.6"/><line x1="40" y1="22" x2="48" y2="28" stroke="#fff" strokeWidth="0.5" opacity="0.6"/><line x1="48" y1="28" x2="56" y2="20" stroke="#fff" strokeWidth="0.5" opacity="0.6"/><line x1="56" y1="20" x2="64" y2="26" stroke="#fff" strokeWidth="0.5" opacity="0.6"/></>
    },
    shodwe: {
      bg: "bg-[#f2f3ef]", header: "text-[#1f6e3f]", accent: "#1f6e3f", photo: "rounded-lg border-2 border-[#1f6e3f]",
      shapes: <><polygon points="0,0 24,0 0,18" fill="#1f6e3f"/><polygon points="0,0 12,0 0,12" fill="#4fb46f"/><polygon points="64,0 44,0 64,28" fill="#4fb46f" opacity="0.9"/><polygon points="0,114 0,84 16,114" fill="#4fb46f"/><polygon points="64,114 64,88 40,114" fill="#1f6e3f" opacity="0.9"/></>
    },
  };

  const c = configs[id] || configs.prefeitura;

  return (
    <div className={`relative w-full overflow-hidden rounded-lg ${c.bg}`} style={{ aspectRatio: "9/16" }}>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 64 114" preserveAspectRatio="none">{c.shapes}</svg>
      <div className="relative z-10 flex flex-col items-center pt-3 pb-2 px-2">
        {/* Mini logo */}
        <div className="w-6 h-6 rounded-full bg-white shadow overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-pmpf.jpg" alt="" className="w-full h-full object-cover"/>
        </div>
        <div className={`mt-1 text-[3px] font-bold text-center uppercase tracking-wider ${c.header}`}>PREF. MUNICIPAL</div>
        <div className={`text-[2.5px] text-center ${c.header} opacity-70`}>Secretaria</div>
        {/* Mini foto */}
        <div className={`mt-2 w-10 h-10 bg-gray-300 ${c.photo}`}/>
        {/* Mini nome */}
        <div className="mt-1.5 w-10 h-1 rounded-full" style={{ backgroundColor: c.accent }}/>
        <div className="mt-0.5 w-6 h-0.5 rounded-full" style={{ backgroundColor: c.accent, opacity: 0.5 }}/>
        {/* Mini botões */}
        <div className="mt-2 w-full space-y-1 px-1">
          <div className="h-2.5 rounded-full border" style={{ borderColor: c.accent }}/>
          <div className="h-2.5 rounded-full border" style={{ borderColor: c.accent }}/>
        </div>
        {/* Mini ícones */}
        <div className="mt-1.5 flex gap-1.5">
          {[1,2,3,4].map(i => <div key={i} className="w-3 h-3 rounded-full" style={{ backgroundColor: c.accent }}/>)}
        </div>
      </div>
      {selected && <div className="absolute inset-0 ring-4 ring-blue-600 rounded-lg"/>}
    </div>
  );
}

export default function CriarPage() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");
  const [photo, setPhoto] = useState("");
  const [whatsapp, setWhatsapp] = useState(DEFAULTS.whatsapp);
  const [email, setEmail] = useState("");
  const [instagram, setInstagram] = useState(DEFAULTS.instagram);
  const [mapsUrl, setMapsUrl] = useState(DEFAULTS.mapsUrl);
  const [websitePmpf, setWebsitePmpf] = useState(DEFAULTS.websitePmpf);
  const [websiteNfse, setWebsiteNfse] = useState(DEFAULTS.websiteNfse);
  const [design, setDesign] = useState<DesignId>("prefeitura");
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState<Employee | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isValid = useMemo(() =>
    name.trim().length >= 2 && role.trim().length >= 1 && phone.replace(/\D/g, "").length >= 10 && department.length >= 2 && photo.length > 0,
    [name, role, phone, department, photo]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid || submitting) return;
    setSubmitting(true); setError(null);
    try {
      const emp = await saveEmployee({
        name: name.trim(), role: role.trim(), phone: phone.trim(), department, photoDataUrl: photo,
        whatsapp: whatsapp.trim(), email: email.trim(), instagram: instagram.trim(), mapsUrl: mapsUrl.trim(),
        websitePmpf: websitePmpf.trim(), websiteNfse: websiteNfse.trim(), design,
      });
      setCreated(emp);
    } catch (err) { setError(err instanceof Error ? err.message : "Erro ao salvar"); }
    finally { setSubmitting(false); }
  };

  const handleReset = () => {
    setCreated(null); setError(null); setName(""); setRole(""); setPhone(""); setDepartment(""); setPhoto("");
    setWhatsapp(DEFAULTS.whatsapp); setEmail(""); setInstagram(DEFAULTS.instagram);
    setMapsUrl(DEFAULTS.mapsUrl); setWebsiteNfse(DEFAULTS.websiteNfse); setDesign("prefeitura");
  };

  const Input = ({ id, label, value, onChange, placeholder, required = false, type = "text" }: {
    id: string; label: string; value: string; onChange: (v: string) => void; placeholder: string; required?: boolean; type?: string;
  }) => (
    <div>
      <label htmlFor={id} className="block text-xs font-bold text-blue-950 mb-1.5 tracking-wide uppercase">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full h-11 px-4 rounded-xl border-2 border-blue-100 bg-blue-50/50 text-sm font-medium text-blue-950 placeholder:text-blue-400 "/>
    </div>
  );

  return (
    <main className="min-h-[100dvh] bg-gradient-to-br from-blue-50 via-white to-blue-100/60">
      <header className="border-b border-blue-100 bg-white/70 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-4xl mx-auto px-5 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-blue-950">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-700 to-blue-950 flex items-center justify-center text-white font-black text-sm">vC</div>
            <span className="font-bold text-sm">vCard PMPF</span>
          </Link>
          <Link href="/lista" className="text-xs font-semibold text-blue-700">Ver cartões →</Link>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-5 py-10">
        <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-950 tracking-tight">Criar vCard do servidor</h1>
          <p className="text-sm text-blue-900/70 mt-2">Preencha os dados, escolha o design e gere o QR Code</p>
        </motion.div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-lg border border-blue-100/80 p-6 sm:p-8 space-y-8">

          {/* === DESIGN SELECTOR COM PREVIEW COMPLETO === */}
          <div>
            <label className="block text-xs font-bold text-blue-950 mb-3 tracking-wide uppercase">Escolha o design do cartão</label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {DESIGNS.map((d) => (
                <button key={d.id} type="button" onClick={() => setDesign(d.id as DesignId)}
                  className={`relative rounded-xl border-2 p-2 text-center transition-all ${design === d.id ? "border-blue-700 shadow-xl scale-[1.03]" : "border-blue-100 hover:border-blue-300"}`}>
                  <DesignPreview id={d.id as DesignId} selected={design === d.id}/>
                  <p className="text-xs font-bold text-blue-950 mt-2">{d.label}</p>
                  <p className="text-[10px] text-blue-700/70">{d.desc}</p>
                  {design === d.id && <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-blue-700 text-white flex items-center justify-center shadow">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>}
                </button>
              ))}
            </div>
          </div>

          {/* === DADOS PESSOAIS === */}
          <div>
            <h3 className="text-sm font-bold text-blue-950 mb-4 uppercase tracking-wider flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-black flex items-center justify-center">1</span>
              Dados pessoais
            </h3>
            <div className="grid sm:grid-cols-[200px_1fr] gap-6">
              <PhotoUpload value={photo} onChange={setPhoto}/>
              <div className="flex flex-col gap-3">
                <Input id="name" label="Nome completo" value={name} onChange={setName} placeholder="Ex: Melry Santos" required/>
                <Input id="role" label="Cargo" value={role} onChange={setRole} placeholder="Ex: Assistente Administrativo"/>
                <Input id="phone" label="Telefone" value={phone} onChange={(v) => setPhone(formatPhone(v))} placeholder="(92) 99999-9999" required type="tel"/>
                <div>
                  <label htmlFor="dept" className="block text-xs font-bold text-blue-950 mb-1.5 tracking-wide uppercase">Secretaria <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <select id="dept" value={department} onChange={(e) => setDepartment(e.target.value)}
                      className="appearance-none w-full h-11 pl-4 pr-10 rounded-xl border-2 border-blue-100 bg-blue-50/50 text-sm font-medium text-blue-950 outline-none focus:border-blue-700 cursor-pointer transition-all">
                      <option value="" disabled>Selecione a secretaria...</option>
                      {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-700 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* === LINKS E CONTATOS === */}
          <div>
            <h3 className="text-sm font-bold text-blue-950 mb-4 uppercase tracking-wider flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-black flex items-center justify-center">2</span>
              Links e contatos
            </h3>
            <p className="text-xs text-blue-700/60 mb-3 -mt-2">Os links já vêm pré-preenchidos com os da PMPF. Ajuste se necessário.</p>
            <div className="grid sm:grid-cols-2 gap-3">
              <Input id="whatsapp" label="WhatsApp" value={whatsapp} onChange={setWhatsapp} placeholder="https://wa.me/5592999999999"/>
              <Input id="email" label="E-mail" value={email} onChange={setEmail} placeholder="servidor@pmpf.am.gov.br" type="email"/>
              <Input id="instagram" label="Instagram" value={instagram} onChange={setInstagram} placeholder="https://instagram.com/prefeiturapmpf"/>
              <Input id="maps" label="Link Google Maps" value={mapsUrl} onChange={setMapsUrl} placeholder="https://maps.google.com/..."/>
              <Input id="pmpf" label="Website Portal PMPF" value={websitePmpf} onChange={setWebsitePmpf} placeholder="https://presidentefigueiredo.am.gov.br"/>
              <Input id="nfse" label="Portal NFS-e Contribuinte" value={websiteNfse} onChange={setWebsiteNfse} placeholder="https://nfse.presidentefigueiredo.am.gov.br"/>
            </div>
          </div>

          {error && (
            <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-start gap-2">
              <svg className="w-4 h-4 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              <span>{error}</span>
            </div>
          )}

          <div className="pt-6 border-t border-blue-100 flex flex-col-reverse sm:flex-row gap-3 sm:items-center sm:justify-between">
            <p className="text-xs text-blue-700/60">{isValid ? "Pronto para gerar" : "Preencha os campos obrigatórios (*)"}</p>
            <button type="submit" disabled={!isValid || submitting}
              className="h-12 px-8 rounded-xl bg-gradient-to-r from-blue-800 to-blue-950 text-white font-semibold text-sm tracking-wide shadow-lg hover:from-blue-700 hover:to-blue-900 disabled:from-blue-200 disabled:to-blue-300 disabled:shadow-none disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all">
              {submitting ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"/> : <>Criar cartão e gerar QR<svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></>}
            </button>
          </div>
        </form>
      </div>
      <QRSuccessModal employee={created} onClose={handleReset}/>
    </main>
  );
}
