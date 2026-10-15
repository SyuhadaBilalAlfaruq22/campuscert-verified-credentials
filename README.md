# CampusCert: Verified Credentials

Buat prototype web responsive bernama CampusCert.

Tujuan:

Membantu panitia kampus menerbitkan sertifikat kegiatan yang terverifikasi dan memungkinkan publik/recruiter melakukan pengecekan keaslian secara transparan.

Target Pengguna:

1. Admin Panitia (Issuer)

2. Mahasiswa (Receiver)

3. Recruiter / Publik (Verifier)

Halaman Utama:

- Landing Page (dengan area Drag & Drop untuk verifikasi cepat sertifikat)

- Modal Connect Wallet (Simulasi Phantom Wallet)

- Dashboard Admin (Upload PDF sertifikat dummy & generate Hash SHA-256 ke Solana Devnet)

- Dashboard Mahasiswa (Daftar sertifikat milik sendiri dengan status terverifikasi)

- Halaman Verifikasi Publik (Hasil status: Valid / Tidak Valid)

Fitur Utama:

- Simulasi Connect Wallet (Phantom Wallet)

- Role-based Access Simulation (Admin, Mahasiswa, Verifier)

- Automatic SHA-256 Hash Generation dari file PDF dummy yang diunggah

- Status Verifikasi Instant (Match / Mismatch Hash)

- Visual Audit Trail dengan dummy Solana Transaction Signature & Block Timestamp

Aturan Keamanan & UI:

- Jangan meminta private key atau seed phrase.

- Simpan data sensitif (Nama, NIM, File PDF) secara off-chain/dummy.

- Hanya simpan Hash SHA-256, Tx Signature, dan Timestamp secara on-chain.

- Tampilan responsive (Sidebar untuk desktop, Navigasi bawah untuk mobile).

- Menggunakan React, TypeScript, dan Tailwind CSS.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1658fd63-6622-465c-8681-b41b610f1b4e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
