import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Link } from "@heroui/link";

import { siteConfig } from "@/config/site";

export default function HeroSection() {
  return (
    <section id="hero" className="relative scroll-mt-24 py-12 md:py-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-0 top-10 h-64 w-64 rounded-full bg-slate-200/60 blur-3xl" />
        <div className="absolute left-10 bottom-10 h-48 w-48 rounded-full bg-slate-300/60 blur-3xl" />
      </div>
      <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <Chip color="primary" variant="flat" className="text-xs">
            Rahma Tailor Cilodong, Kota Depok
          </Chip>
          <h1 className="text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
            Jasa jahit dan vermak pakaian yang rapi, cepat, dan terpercaya.
          </h1>
          <p className="text-lg text-slate-600">
            Kami melayani jahit baru, vermak, ganti resleting, hingga perbaikan
            busana formal. Fokus untuk warga Cilodong, Kota Depok dengan hasil
            presisi dan nyaman dipakai.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              as={Link}
              color="primary"
              href={siteConfig.links.whatsapp}
              variant="shadow"
            >
              Konsultasi via WhatsApp
            </Button>
            <Button as={Link} href="#services" variant="bordered">
              Lihat Layanan
            </Button>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-slate-500">
            <span>Respon cepat</span>
            <span>•</span>
            <span>Jahitan presisi</span>
            <span>•</span>
            <span>Harga bersahabat</span>
          </div>
        </div>
        <Card className="section-surface shadow-xl">
          <CardBody className="space-y-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold uppercase text-slate-500">
                Layanan Favorit
              </p>
              <h2 className="text-2xl font-semibold text-slate-900">
                Vermak rapi untuk semua jenis pakaian
              </h2>
            </div>
            <p className="text-sm text-slate-600">
              Mulai dari celana kerja, gamis, hingga jaket. Rahma Tailor siap
              bantu merapikan ukuran agar tampil percaya diri setiap hari.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                "Tepat ukuran",
                "Jahitan halus",
                "Bahan berkualitas",
                "Selesai sesuai jadwal",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-slate-200 bg-white/70 px-3 py-2 text-sm text-slate-600"
                >
                  {item}
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </section>
  );
}
