import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-[100dvh] bg-gradient-to-br from-blue-50 via-white to-blue-100/60 flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-blue-700 to-blue-950 flex items-center justify-center text-white font-black text-xl shadow-xl shadow-blue-900/30">vC</div>
        <h1 className="text-4xl font-black text-blue-950 tracking-tight">vCard Digital<br/><span className="text-blue-700">PMPF</span></h1>
        <p className="mt-4 text-blue-900/70 text-sm">Cadastre servidores, escolha o design, gere QR Codes.</p>
        <div className="mt-8 flex flex-col gap-3">
          <Link href="/criar" className="block w-full h-14 leading-[3.5rem] rounded-2xl bg-gradient-to-r from-blue-800 to-blue-950 text-white font-semibold text-sm hover:from-blue-700 hover:to-blue-900 shadow-xl shadow-blue-900/30 transition-all">Criar novo cartão →</Link>
          <Link href="/lista" className="block w-full h-14 leading-[3.5rem] rounded-2xl bg-white border-2 border-blue-700 text-blue-950 font-semibold text-sm hover:bg-blue-50 transition-all">Ver cartões salvos</Link>
        </div>
      </div>
    </main>
  );
}
