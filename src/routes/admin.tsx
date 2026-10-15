import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Guard, Dropzone, AuditTrail } from "@/components/cc";
import { useStore, sha256File, short, DEMO_STUDENT, type OnChain } from "@/lib/store";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Dashboard Admin — CampusCert" },
      { name: "description", content: "Terbitkan sertifikat kegiatan dan catat hash SHA-256 ke Solana Devnet." },
      { property: "og:title", content: "Dashboard Admin — CampusCert" },
      { property: "og:description", content: "Penerbitan sertifikat terverifikasi untuk panitia kampus." },
    ],
  }),
  component: () => <Guard role="admin"><Admin /></Guard>,
});

const field = "w-full rounded-lg border bg-input/30 px-3 py-2 text-sm outline-none focus:border-primary";

function Admin() {
  const { issue, off, on } = useStore();
  const [f, setF] = useState({ name: "", nim: "", event: "", owner: DEMO_STUDENT });
  const [file, setFile] = useState<File | null>(null);
  const [hash, setHash] = useState("");
  const [busy, setBusy] = useState(false);
  const [last, setLast] = useState<OnChain | null>(null);

  const pick = async (x: File) => { setFile(x); setHash(await sha256File(x)); };
  const submit = () => {
    if (!file || !f.name || !f.nim || !f.event) { toast.error("Lengkapi data dan unggah PDF"); return; }
    if (on.some((r) => r.hash === hash)) { toast.error("Hash ini sudah pernah diterbitkan"); return; }
    setBusy(true);
    setTimeout(() => {
      setLast(issue({ ...f, fileName: file.name }, hash));
      setBusy(false); setFile(null); setHash(""); setF({ ...f, name: "", nim: "", event: "" });
      toast.success("Sertifikat tercatat di Solana Devnet (simulasi)");
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard Admin</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-3 rounded-2xl border bg-card p-5">
          <h2 className="font-bold">Terbitkan sertifikat</h2>
          <input className={field} placeholder="Nama mahasiswa" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <input className={field} placeholder="NIM" value={f.nim} onChange={(e) => setF({ ...f, nim: e.target.value })} />
          <input className={field} placeholder="Nama kegiatan" value={f.event} onChange={(e) => setF({ ...f, event: e.target.value })} />
          <input className={`${field} font-mono`} placeholder="Wallet penerima" value={f.owner} onChange={(e) => setF({ ...f, owner: e.target.value })} />
          <Dropzone onFile={pick} label={file ? file.name : "Unggah PDF sertifikat dummy"} />
          {hash && <div className="rounded-lg bg-muted p-3"><div className="text-xs text-muted-foreground">SHA-256</div><div className="break-all font-mono text-xs">{hash}</div></div>}
          <button disabled={busy} onClick={submit} className="flex w-full items-center justify-center gap-2 rounded-lg bg-sol py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60">
            {busy && <Loader2 size={16} className="animate-spin" />}Terbitkan ke Solana Devnet
          </button>
          <p className="text-xs text-muted-foreground">Nama, NIM & PDF disimpan off-chain. Hanya hash, signature & timestamp yang on-chain.</p>
        </div>
        <div className="rounded-2xl border bg-card p-5">
          <h2 className="mb-4 font-bold">Audit trail transaksi terakhir</h2>
          {last ? <AuditTrail rec={last} /> : <p className="text-sm text-muted-foreground">Belum ada transaksi di sesi ini.</p>}
        </div>
      </div>
      <div className="overflow-x-auto rounded-2xl border bg-card">
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-muted-foreground"><tr>{["ID", "Nama", "Kegiatan", "Hash", "Tx"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
          <tbody>
            {off.map((o) => { const r = on.find((x) => x.id === o.id)!; return (
              <tr key={o.id} className="border-t">
                <td className="p-3 font-mono">{o.id}</td><td className="p-3">{o.name}</td><td className="p-3">{o.event}</td>
                <td className="p-3 font-mono text-xs">{short(r.hash)}</td><td className="p-3 font-mono text-xs">{short(r.signature)}</td>
              </tr>); })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
