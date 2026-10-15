import { createFileRoute, Link } from "@tanstack/react-router";
import { Upload, GraduationCap, ShieldCheck } from "lucide-react";
import { VerifyPanel } from "@/components/VerifyPanel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampusCert — Sertifikat Kampus Terverifikasi di Solana" },
      { name: "description", content: "Terbitkan dan verifikasi keaslian sertifikat kegiatan kampus dengan hash SHA-256 di Solana Devnet." },
      { property: "og:title", content: "CampusCert — Sertifikat Kampus Terverifikasi" },
      { property: "og:description", content: "Verifikasi sertifikat kampus secara instan dan transparan." },
    ],
  }),
  component: Index,
});

const ROLES = [
  { icon: Upload, t: "Admin Panitia", d: "Unggah PDF, hash SHA-256 dicatat ke Solana.", to: "/admin" },
  { icon: GraduationCap, t: "Mahasiswa", d: "Lihat & bagikan sertifikat terverifikasi.", to: "/student" },
  { icon: ShieldCheck, t: "Recruiter / Publik", d: "Cek keaslian dalam hitungan detik.", to: "/verify" },
] as const;

function Index() {
  return (
    <div className="space-y-10">
      <section className="pt-4 md:pt-10">
        <span className="rounded-full border px-3 py-1 text-xs text-muted-foreground">Prototype • Solana Devnet (simulasi)</span>
        <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">Sertifikat kampus yang <span className="text-sol">tak bisa dipalsukan.</span></h1>
        <p className="mt-4 max-w-xl text-muted-foreground">Data pribadi tetap off-chain. Hanya hash SHA-256, tx signature, dan timestamp yang tercatat on-chain.</p>
      </section>
      <section className="rounded-2xl border bg-card p-5 md:p-6">
        <h2 className="mb-4 text-xl font-bold">Verifikasi cepat</h2>
        <VerifyPanel />
      </section>
      <section className="grid gap-4 md:grid-cols-3">
        {ROLES.map((r) => (
          <Link key={r.t} to={r.to} className="rounded-2xl border bg-card p-5 transition hover:border-primary">
            <r.icon className="mb-3 text-primary" />
            <h3 className="font-bold">{r.t}</h3>
            <p className="text-sm text-muted-foreground">{r.d}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
