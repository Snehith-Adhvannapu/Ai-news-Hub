import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Insight Hub",
  description: "Learn AI while staying updated. Daily AI news, simple explanations, and weekly insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-slate-950 text-slate-100 antialiased overflow-hidden flex h-screen`}>
        <Sidebar />
        <div className="flex-1 flex flex-col h-full bg-slate-950/50">
          <Topbar />
          <main className="flex-1 overflow-y-auto w-full max-w-7xl mx-auto p-8 lg:p-10">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
