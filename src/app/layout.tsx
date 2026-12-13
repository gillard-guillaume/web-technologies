import "./globals.css";

import { connection } from "next/server";

import NavBar from "@/src/components/navbar";
import Footer from "@/src/components/footer";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();

  return (
    <html>
      <body className="flex h-screen flex-col overflow-hidden">
        <NavBar />

        <main className="min-h-0 flex-1 overflow-y-auto bg-[#003B5C]">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
