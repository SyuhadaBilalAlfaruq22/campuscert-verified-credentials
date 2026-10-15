import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, Copy } from "lucide-react";
import { toast } from "sonner";
import { Guard, AuditTrail } from "@/components/cc";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/student")({
  head: () => ({
    meta: [
      { title: "Sertifikat Saya — CampusCert" },
      { name: "description", content: "Daftar sertifikat kegiatan milik mahasiswa dengan status terverifikasi on-chain." },
      { property: "og:title", content: "Sertifikat Saya — CampusCert" },
      { property: "og:description", content: "Kelola dan bagikan sertifikat kampus terverifikasi." },
    ],
  }),
  component: () => <Guard role="student"><Student /></Guard>,
});

function Student() {
  const { wallet, off, on } = useStore();
  const mine = off.filter((o) => o.owner === wallet?.address);
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Sertifikat Saya</h1>
      {mine.length === 0 && <p className="text-muted-foreground">Belum ada sertifikat.</p>}
      <div className="grid gap-4 md:grid-cols-2">
        {mine.map((o) => { const r = on.find((x) => x.id === o.id)!; return (
          <div key={o.id} className="rounded-2xl border bg-card p-5">
            <div className="mb-1 flex items-start justify-between gap-2">
              <h3 className="min-w-0 font-bold">{o.event}</h3>
              <span className="flex shrink-0 items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-xs text-success"><BadgeCheck size={14} />Terverifikasi</span>
            </div>
            <p className="mb-4 text-sm text-muted-foreground">{o.name} • {o.nim} • {o.id}</p>
            <AuditTrail rec={r} />
            <div className="mt-4 flex gap-2">
              <button onClick={() => { navigator.clipboard.writeText(`${location.origin}/verify?q=${o.id}`); toast.success("Link verifikasi disalin"); }} className="flex items-center gap-1 rounded-lg bg-secondary px-3 py-2 text-xs"><Copy size={14} />Salin link</button>
              <Link to="/verify" search={{ q: o.id }} className="rounded-lg border px-3 py-2 text-xs">Buka verifikasi</Link>
            </div>
          </div>); })}
      </div>
    </div>
  );
}
