import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MindPilot – Dein persönliches KI-Cockpit",
  description: "Plane klarer, arbeite fokussierter und erreiche deine Ziele mit MindPilot."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="de"><body>{children}</body></html>;
}