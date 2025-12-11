import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Next 16 Generators Demo",
  description: "Demo project with code generators for a senior FE workflow",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <main className="max-w-5xl mx-auto py-10">{children}</main>
      </body>
    </html>
  );
}
