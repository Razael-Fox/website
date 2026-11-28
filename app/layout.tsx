import type { Metadata, Viewport } from "next";
import "./globals.css";
import { BottomNav } from "@/components/BottomNav";

export const metadata: Metadata = {
  title: {
    default: "razael.exe — Portfolio",
    template: "%s — razael.exe",
  },
  description:
    "Profile portofolio razael.exe. Sosial utama GitHub dan kumpulan proyek repo.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // iPhone liquid glass: hormati safe-area (notch / Dynamic Island / home bar).
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
    { media: "(prefers-color-scheme: light)", color: "#eef1f7" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body>
        {/* Latar belakang liquid glass */}
        <div className="bg-glow" aria-hidden="true">
          <span className="blob blob--1" />
          <span className="blob blob--2" />
          <span className="blob blob--3" />
        </div>

        <div className="app-shell">{children}</div>

        <BottomNav />
      </body>
    </html>
  );
}
