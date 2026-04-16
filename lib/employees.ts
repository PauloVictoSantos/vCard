import { supabase, PHOTOS_BUCKET } from "./supabase";

export type Employee = {
  id: string;
  name: string;
  role: string;
  phone: string;
  department: string;
  photoUrl: string;
  whatsapp: string;
  email: string;
  instagram: string;
  mapsUrl: string;
  websitePmpf: string;
  websiteNfse: string;
  design: string;
  createdAt: string;
};

type DbRow = {
  id: string;
  name: string;
  role: string;
  phone: string;
  department: string;
  photo_url: string;
  whatsapp: string;
  email: string;
  instagram: string;
  maps_url: string;
  website_pmpf: string;
  website_nfse: string;
  design: string;
  created_at: string;
};

function fromRow(row: DbRow): Employee {
  return {
    id: row.id,
    name: row.name,
    role: row.role ?? "",
    phone: row.phone,
    department: row.department,
    photoUrl: row.photo_url,
    whatsapp: row.whatsapp ?? "",
    email: row.email ?? "",
    instagram: row.instagram ?? "",
    mapsUrl: row.maps_url ?? "",
    websitePmpf: row.website_pmpf ?? "https://presidentefigueiredo.am.gov.br",
    websiteNfse: row.website_nfse ?? "",
    design: row.design ?? "prefeitura",
    createdAt: row.created_at,
  };
}

export async function listEmployees(): Promise<Employee[]> {
  const { data, error } = await supabase.from("employees").select("*").order("created_at", { ascending: false });
  if (error) { console.error(error); return []; }
  return (data as DbRow[]).map(fromRow);
}

export async function getEmployee(id: string): Promise<Employee | null> {
  const { data, error } = await supabase.from("employees").select("*").eq("id", id).maybeSingle();
  if (error || !data) return null;
  return fromRow(data as DbRow);
}

async function uploadPhoto(dataUrl: string): Promise<string> {
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  const ext = blob.type === "image/png" ? "png" : "jpg";
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from(PHOTOS_BUCKET).upload(fileName, blob, { contentType: blob.type, cacheControl: "3600", upsert: false });
  if (error) throw new Error(`Upload falhou: ${error.message}`);
  return supabase.storage.from(PHOTOS_BUCKET).getPublicUrl(fileName).data.publicUrl;
}

export type SaveInput = {
  name: string;
  role: string;
  phone: string;
  department: string;
  photoDataUrl: string;
  whatsapp: string;
  email: string;
  instagram: string;
  mapsUrl: string;
  websitePmpf: string;
  websiteNfse: string;
  design: string;
};

export async function saveEmployee(input: SaveInput): Promise<Employee> {
  const photoUrl = await uploadPhoto(input.photoDataUrl);
  const { data, error } = await supabase.from("employees").insert({
    name: input.name, role: input.role, phone: input.phone, department: input.department,
    photo_url: photoUrl, whatsapp: input.whatsapp, email: input.email, instagram: input.instagram,
    maps_url: input.mapsUrl, website_pmpf: input.websitePmpf, website_nfse: input.websiteNfse,
    design: input.design,
  }).select().single();
  if (error || !data) throw new Error(error?.message ?? "Falha ao salvar");
  return fromRow(data as DbRow);
}

export async function deleteEmployee(id: string): Promise<void> {
  const emp = await getEmployee(id);
  if (emp?.photoUrl) {
    const f = emp.photoUrl.split("/").pop();
    if (f) await supabase.storage.from(PHOTOS_BUCKET).remove([f]);
  }
  await supabase.from("employees").delete().eq("id", id);
}

export function formatPhone(raw: string): string {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
