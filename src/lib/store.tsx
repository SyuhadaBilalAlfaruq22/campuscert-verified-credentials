import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Role = "admin" | "student" | "verifier";
export type OffChain = { id: string; name: string; nim: string; event: string; fileName: string; owner: string };
export type OnChain = { id: string; hash: string; signature: string; slot: number; timestamp: number };

const B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
export const randB58 = (n: number) =>
  Array.from(crypto.getRandomValues(new Uint8Array(n)), (b) => B58[b % 58]).join("");

export async function sha256File(file: File) {
  const buf = await crypto.subtle.digest("SHA-256", await file.arrayBuffer());
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

export const DEMO_STUDENT = "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU";

const seedOff: OffChain[] = [
  { id: "CC-0001", name: "Rina Pratiwi", nim: "2201001", event: "Seminar Blockchain 2026", fileName: "rina.pdf", owner: DEMO_STUDENT },
  { id: "CC-0002", name: "Rina Pratiwi", nim: "2201001", event: "Hackathon Kampus", fileName: "rina-hack.pdf", owner: DEMO_STUDENT },
];
const seedOn: OnChain[] = [
  { id: "CC-0001", hash: "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08", signature: "4sGjMW1sUnHzSxGspuhpqLDx6wiyjNtZAMdL4VZHirAn5ZTvJ8k3hT2fLoDNsXK8N3mQbzRwYhUaYc1pE7dQvBfe", slot: 312450981, timestamp: 1760000000000 },
  { id: "CC-0002", hash: "2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae", signature: "3bWkM2e8XLz9dQcR5vPtNfYa7HgUjK1sLmDnE4rT6wB9xC2yZ8aVpQ3uF5oJhG7iK1lM9nR2tS4vW6xY8zA1bC3d", slot: 312987654, timestamp: 1762000000000 },
];

type Wallet = { address: string; role: Role } | null;
type Ctx = {
  wallet: Wallet; connect: (r: Role) => void; disconnect: () => void;
  off: OffChain[]; on: OnChain[];
  issue: (d: Omit<OffChain, "id">, hash: string) => OnChain;
  modalOpen: boolean; setModalOpen: (v: boolean) => void;
};
const C = createContext<Ctx>(null!);

function load<T>(k: string, d: T): T {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [wallet, setWallet] = useState<Wallet>(null);
  const [off, setOff] = useState(seedOff);
  const [on, setOn] = useState(seedOn);
  const [modalOpen, setModalOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setWallet(load("cc_wallet", null)); setOff(load("cc_off", seedOff)); setOn(load("cc_on", seedOn)); setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("cc_wallet", JSON.stringify(wallet));
    localStorage.setItem("cc_off", JSON.stringify(off));
    localStorage.setItem("cc_on", JSON.stringify(on));
  }, [wallet, off, on, ready]);

  const connect = (role: Role) =>
    setWallet({ role, address: role === "student" ? DEMO_STUDENT : randB58(44) });
  const issue: Ctx["issue"] = (d, hash) => {
    const id = `CC-${String(off.length + 1).padStart(4, "0")}`;
    const rec = { id, hash, signature: randB58(88), slot: 313000000 + Math.floor(Math.random() * 99999), timestamp: Date.now() };
    setOff((p) => [{ ...d, id }, ...p]);
    setOn((p) => [rec, ...p]);
    return rec;
  };
  return (
    <C.Provider value={{ wallet, connect, disconnect: () => setWallet(null), off, on, issue, modalOpen, setModalOpen }}>
      {children}
    </C.Provider>
  );
}
export const useStore = () => useContext(C);
export const short = (s: string, n = 6) => `${s.slice(0, n)}…${s.slice(-n)}`;
