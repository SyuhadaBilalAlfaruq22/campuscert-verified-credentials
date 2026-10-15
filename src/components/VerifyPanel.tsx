import { useState } from "react";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { useStore, sha256File, type OnChain, type OffChain } from "@/lib/store";
import { Dropzone, AuditTrail } from "./cc";

type Result = { hash: string; fileName?: string | undefined; on?: OnChain | undefined; off?: OffChain | undefined };

export function VerifyPanel({ initial }: { initial?: string | undefined }) {
  const { on, off } = useStore();
  const [q, setQ] = useState(initial ?? "");
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<Result | null>(null);

  const check = (hash: string, fileName?: string) => {
    const key = hash.trim();
    const rec = on.find((r) => r.hash === key.toLowerCase() || r.id === key.toUpperCase());
    setRes({ hash: key, fileName, on: rec, off: rec && off.find((o) => o.id === rec.id) });
  };
  const onFile = async (f: File) => {
    setBusy(true);
    const h = await sha256File(f);
    setBusy(false);
    check(h, f.name);
  };

  return (
    <div className="space-y-4">
      <Dropzone onFile={onFile} />
      <form onSubmit={(e) => { e.preventDefault(); if (q) check(q); }} className="flex gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="atau masukkan Hash / ID (mis. CC-0001)" className="min-w-0 flex-1 rounded-lg border bg-input/30 px-3 py-2 text-sm outline-none focus:border-primary" />
        <button className="shrink-0 rounded-lg bg-secondary px-4 text-sm font-medium">Cek</button>
      </form>
      {busy && <p className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="animate-spin" size={16} />Menghitung SHA-256…</p>}
      {res && (
        <div className={`rounded-2xl border p-5 ${res.on ? "border-success/50 bg-success/10" : "border-destructive/50 bg-destructive/10"}`}>
          <div className="mb-3 flex items-center gap-2">
            {res.on ? <CheckCircle2 className="text-success" /> : <XCircle className="text-destructive" />}
            <h3 className="text-lg font-bold">{res.on ? "VALID — Hash Match" : "TIDAK VALID — Hash Mismatch"}</h3>
          </div>
          {res.fileName && <p className="text-xs text-muted-foreground">File: {res.fileName}</p>}
          <p className="mb-4 break-all font-mono text-xs text-muted-foreground">{res.hash}</p>
          {res.on ? (
            <>
              {res.off && <p className="mb-4 text-sm">Diterbitkan untuk <b>{res.off.name}</b> — {res.off.event}</p>}
              <AuditTrail rec={res.on} />
            </>
          ) : (
            <p className="text-sm">Hash tidak ditemukan di catatan on-chain. Sertifikat mungkin diubah atau tidak pernah diterbitkan.</p>
          )}
        </div>
      )}
    </div>
  );
}
