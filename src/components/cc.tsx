import { Link, useLocation } from "@tanstack/react-router";
import { useRef, useState, type ReactNode } from "react";
import { Home, ShieldCheck, Upload, GraduationCap, Wallet, X, Lock, FileUp, LogOut, ExternalLink } from "lucide-react";
import { useStore, short, type Role, type OnChain } from "@/lib/store";

const NAV = [
  { to: "/", label: "Beranda", icon: Home },
  { to: "/verify", label: "Verifikasi", icon: ShieldCheck },
  { to: "/admin", label: "Admin", icon: Upload },
  { to: "/student", label: "Mahasiswa", icon: GraduationCap },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { wallet, setModalOpen, disconnect } = useStore();
  return (
    <div className="min-h-screen md:flex">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r bg-card p-5 md:flex">
        <Link to="/" className="mb-8 flex items-center gap-2 font-display text-xl font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-sol text-primary-foreground"><ShieldCheck size={20} /></span>
          CampusCert
        </Link>
        <nav className="flex flex-col gap-1">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${pathname === n.to ? "bg-secondary text-primary" : "text-muted-foreground hover:bg-secondary"}`}>
              <n.icon size={18} /> {n.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto"><WalletButton /></div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col pb-20 md:pb-0">
        <header className="flex items-center justify-between border-b px-4 py-3 md:hidden">
          <span className="font-display text-lg font-bold">Campus<span className="text-sol">Cert</span></span>
          {wallet ? (
            <button onClick={disconnect} className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1.5 text-xs"><LogOut size={14} />{short(wallet.address, 4)}</button>
          ) : (
            <button onClick={() => setModalOpen(true)} className="rounded-full bg-sol px-3 py-1.5 text-xs font-semibold text-primary-foreground">Connect</button>
          )}
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 p-4 md:p-8">{children}</main>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t bg-card md:hidden">
        {NAV.map((n) => (
          <Link key={n.to} to={n.to} className={`flex flex-col items-center gap-1 py-2.5 text-[11px] ${pathname === n.to ? "text-primary" : "text-muted-foreground"}`}>
            <n.icon size={20} />{n.label}
          </Link>
        ))}
      </nav>
      <WalletModal />
    </div>
  );
}

const ROLE_LABEL: Record<Role, string> = { admin: "Admin Panitia", student: "Mahasiswa", verifier: "Verifier / Recruiter" };

export function WalletButton() {
  const { wallet, setModalOpen, disconnect } = useStore();
  if (!wallet)
    return <button onClick={() => setModalOpen(true)} className="flex w-full items-center justify-center gap-2 rounded-lg bg-sol px-4 py-2.5 text-sm font-semibold text-primary-foreground"><Wallet size={16} />Connect Wallet</button>;
  return (
    <div className="rounded-lg border bg-secondary p-3 text-sm">
      <div className="text-xs text-muted-foreground">{ROLE_LABEL[wallet.role]}</div>
      <div className="font-mono">{short(wallet.address, 5)}</div>
      <button onClick={disconnect} className="mt-2 flex items-center gap-1 text-xs text-destructive"><LogOut size={12} />Disconnect</button>
    </div>
  );
}

function WalletModal() {
  const { modalOpen, setModalOpen, connect } = useStore();
  const [step, setStep] = useState<"pick" | "connecting">("pick");
  if (!modalOpen) return null;
  const go = (r: Role) => {
    setStep("connecting");
    setTimeout(() => { connect(r); setStep("pick"); setModalOpen(false); }, 900);
  };
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-background/80 p-4 backdrop-blur" onClick={() => setModalOpen(false)}>
      <div className="w-full max-w-sm rounded-2xl border bg-card p-6" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold">Connect Phantom (Simulasi)</h2>
          <button onClick={() => setModalOpen(false)} aria-label="Tutup"><X size={18} /></button>
        </div>
        {step === "connecting" ? (
          <div className="py-10 text-center text-muted-foreground"><div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />Menunggu persetujuan wallet…</div>
        ) : (
          <>
            <p className="mb-4 text-sm text-muted-foreground">Pilih peran untuk simulasi akses:</p>
            <div className="flex flex-col gap-2">
              {(Object.keys(ROLE_LABEL) as Role[]).map((r) => (
                <button key={r} onClick={() => go(r)} className="rounded-lg border bg-secondary px-4 py-3 text-left text-sm hover:border-primary">{ROLE_LABEL[r]}</button>
              ))}
            </div>
            <div className="mt-4 flex gap-2 rounded-lg bg-muted p-3 text-xs text-muted-foreground">
              <Lock size={14} className="shrink-0 text-primary" />CampusCert tidak akan pernah meminta private key atau seed phrase Anda.
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function Dropzone({ onFile, label = "Tarik & lepas PDF sertifikat di sini" }: { onFile: (f: File) => void; label?: string }) {
  const [over, setOver] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); const f = e.dataTransfer.files[0]; if (f) onFile(f); }}
      onClick={() => ref.current?.click()}
      className={`cursor-pointer rounded-2xl border-2 border-dashed p-8 text-center transition ${over ? "border-primary bg-primary/10" : "border-input hover:border-primary/60"}`}
    >
      <FileUp className="mx-auto mb-3 text-primary" size={36} />
      <p className="font-medium">{label}</p>
      <p className="text-xs text-muted-foreground">atau klik untuk memilih file (.pdf)</p>
      <input ref={ref} type="file" accept="application/pdf" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f); e.target.value = ""; }} />
    </div>
  );
}

export function AuditTrail({ rec }: { rec: OnChain }) {
  const rows = [
    ["Hash SHA-256", rec.hash],
    ["Tx Signature", rec.signature],
    ["Slot", rec.slot.toLocaleString()],
    ["Block Timestamp", new Date(rec.timestamp).toLocaleString("id-ID")],
  ];
  return (
    <ol className="relative ml-2 border-l border-primary/40">
      {rows.map(([k, v]) => (
        <li key={k} className="mb-4 ml-5">
          <span className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full bg-sol" />
          <div className="text-xs text-muted-foreground">{k}</div>
          <div className="break-all font-mono text-xs">{v}</div>
        </li>
      ))}
      <li className="ml-5">
        <a href={`https://explorer.solana.com/tx/${rec.signature}?cluster=devnet`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-primary">Lihat di Solana Explorer (devnet, dummy) <ExternalLink size={12} /></a>
      </li>
    </ol>
  );
}

export function Guard({ role, children }: { role: Role; children: ReactNode }) {
  const { wallet, setModalOpen } = useStore();
  if (wallet?.role === role) return <>{children}</>;
  return (
    <div className="mx-auto mt-16 max-w-md rounded-2xl border bg-card p-8 text-center">
      <Lock className="mx-auto mb-3 text-accent" size={32} />
      <h2 className="text-xl font-bold">Akses ditolak</h2>
      <p className="mb-5 mt-2 text-sm text-muted-foreground">Halaman ini khusus peran <b>{ROLE_LABEL[role]}</b>. Hubungkan wallet dengan peran tersebut.</p>
      <button onClick={() => setModalOpen(true)} className="rounded-lg bg-sol px-5 py-2.5 text-sm font-semibold text-primary-foreground">Connect Wallet</button>
    </div>
  );
}
