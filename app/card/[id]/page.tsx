import Link from "next/link";
import { getEmployee } from "@/lib/employees";
import { VCardRouter } from "@/components/VCardRouter";

export const revalidate = 0;

export default async function CardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const employee = await getEmployee(id);
  if (!employee) {
    return (
      <div className="min-h-[100dvh] bg-blue-950 flex flex-col items-center justify-center px-6 text-center">
        <div className="text-blue-400 text-sm tracking-widest uppercase mb-3 font-bold">404</div>
        <h1 className="text-3xl font-black text-white mb-2">Cartão não encontrado</h1>
        <p className="text-blue-200/70 text-sm mb-6">Este vCard não existe ou foi removido.</p>
        <Link href="/criar" className="px-6 py-3 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-600 transition-colors">Criar novo cartão</Link>
      </div>
    );
  }
  return <VCardRouter employee={employee} />;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const emp = await getEmployee(id);
  if (!emp) return { title: "Cartão não encontrado" };
  return { title: `${emp.name} · vCard PMPF`, description: emp.department };
}
