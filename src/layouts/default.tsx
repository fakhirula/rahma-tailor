import { Link } from "@heroui/link";

import { Navbar } from "@/components/navbar";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <header>
        <Navbar />
      </header>
      <main className="container mx-auto max-w-7xl px-6 flex-grow pt-16">
        {children}
      </main>
      <footer className="w-full flex items-center justify-center py-6">
        <div className="text-center text-sm text-default-500">
          <p>Rahma Tailor - Jasa Jahit dan Vermak Pakaian Cilodong, Kota Depok.</p>
          <p>
            Hubungi WhatsApp 082111244620 untuk konsultasi cepat dan jadwal
            pengerjaan.
          </p>
        </div>
      </footer>
    </div>
  );
}
