import type { Metadata } from "next";
import "@copilotkit/react-core/v2/styles.css";
import "./globals.css";
import { AppNavbar } from "@/components/app-navbar";
import { AppSidebar } from "@/components/app-sidebar";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Library CRM",
  description: "TP Agent IA",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <Providers>
          <div className="min-h-screen md:flex">
            <AppSidebar />

            <div className="flex min-w-0 flex-1 flex-col">
              <AppNavbar />
              <main className="flex-1 bg-slate-50 p-6">{children}</main>
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}