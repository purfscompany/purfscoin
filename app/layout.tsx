import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PURFS COIN — Miner",
  description: "PURFS COIN community mining dashboard prototype",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
