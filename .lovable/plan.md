# CampusCert — Prototype Plan

Prototype frontend-only (tanpa backend). Semua data disimulasikan di browser (localStorage) agar bisa dicoba langsung.

## Halaman
- `/` Landing: hero, penjelasan 3 peran, area Drag & Drop PDF untuk verifikasi cepat (hash dihitung di browser lalu dicocokkan).
- Modal Connect Wallet: simulasi Phantom (alamat dummy), pilih peran Admin / Mahasiswa / Verifier. Ada catatan tegas: tidak pernah meminta private key / seed phrase.
- `/admin` Dashboard Admin: form Nama, NIM, Kegiatan + upload PDF, SHA-256 otomatis, tombol "Terbitkan ke Solana Devnet" (simulasi: tx signature base58 dummy, slot & block timestamp), tabel sertifikat terbit.
- `/student` Dashboard Mahasiswa: daftar sertifikat milik wallet/NIM, badge Terverifikasi, salin link verifikasi.
- `/verify` Verifikasi Publik: upload PDF atau masukkan hash/ID → hasil Valid (Match) / Tidak Valid (Mismatch), plus Audit Trail visual (hash, tx signature, slot, timestamp, link Solana Explorer devnet).

## Akses peran
Rute admin/mahasiswa dijaga berdasarkan peran wallet tersimpan; jika tidak sesuai, tampil layar "akses ditolak" + tombol connect.

## Data
- Off-chain (dummy): nama, NIM, kegiatan, nama file.
- "On-chain" (simulasi ledger terpisah): hanya hash SHA-256, tx signature, timestamp, slot.
- Beberapa data contoh disiapkan agar dashboard tidak kosong.

## Tampilan
Responsive: sidebar di desktop, navigasi bawah di mobile. Gaya akademis-modern gelap dengan aksen gradasi hijau-ungu khas Solana, font Space Grotesk + DM Sans.

## Technical
- TanStack routes: index, admin, student, verify; layout app shell di __root.
- `crypto.subtle.digest('SHA-256')` untuk hash.
- Store: React context + localStorage (wallet, role, certs, ledger).
- Komponen: WalletModal, Dropzone, AuditTrail, AppShell (Sidebar/BottomNav).
- Head metadata per rute.
