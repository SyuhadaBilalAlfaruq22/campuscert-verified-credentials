import { createFileRoute } from "@tanstack/react-router";
import { VerifyPanel } from "@/components/VerifyPanel";

export const Route = createFileRoute("/verify")({
  validateSearch: (s: Record<string, unknown>) => ({ q: typeof s["q"] === "string" ? s["q"] : undefined }),
  head: () => ({
    meta: [
      { title: "Verifikasi Sertifikat — CampusCert" },
      { name: "description", content: "Cek keaslian sertifikat kampus: Valid atau Tidak Valid, lengkap dengan audit trail Solana." },
      { property: "og:title", content: "Verifikasi Sertifikat — CampusCert" },
      { property: "og:description", content: "Cek keaslian sertifikat kampus secara transparan." },
    ],
  }),
  component: Verify,
});

function Verify() {
  const { q } = Route.useSearch();
  return (
    <div>
      <h1 className="mb-1 text-3xl font-bold">Verifikasi Publik</h1>
      <p className="mb-6 text-sm text-muted-foreground">Unggah PDF atau masukkan hash/ID sertifikat. Tanpa perlu wallet.</p>
      <VerifyPanel initial={q} />
    </div>
  );
}
