import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { Input, Textarea } from "@heroui/input";
import { Link } from "@heroui/link";

import { siteConfig } from "@/config/site";

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 py-12 md:py-16">
      <div className="space-y-3">
        <h2 className="text-3xl font-semibold text-slate-900">Hubungi Kami</h2>
        <p className="max-w-2xl text-slate-600">
          Butuh konsultasi ukuran atau jadwal pengerjaan? Hubungi Rahma Tailor di
          Cilodong, Kota Depok melalui WhatsApp.
        </p>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="section-surface shadow-lg">
          <CardBody className="space-y-4">
            <h3 className="text-xl font-semibold text-slate-900">
              Kirim pesan cepat
            </h3>
            <form className="space-y-3">
              <Input label="Nama" placeholder="Nama lengkap" variant="bordered" />
              <Input
                label="Nomor WhatsApp"
                placeholder="Contoh: 082111244620"
                variant="bordered"
              />
              <Textarea
                label="Kebutuhan"
                placeholder="Tuliskan jenis jahit atau vermak yang dibutuhkan"
                variant="bordered"
              />
              <Button
                as={Link}
                color="primary"
                href={siteConfig.links.whatsapp}
                variant="shadow"
              >
                Kirim lewat WhatsApp
              </Button>
            </form>
          </CardBody>
        </Card>
        <div className="space-y-4">
          <Card className="section-surface shadow-lg">
            <CardBody className="space-y-3">
              <h3 className="text-xl font-semibold text-slate-900">
                Informasi Kontak
              </h3>
              <div className="space-y-1 text-sm text-slate-600">
                <p>Alamat: Cilodong, Kota Depok</p>
                <p>WhatsApp: 082111244620</p>
                <p>Jam layanan: 09.00 - 19.00 WIB</p>
              </div>
              <Button
                as={Link}
                href={siteConfig.links.maps}
                variant="bordered"
              >
                Lihat Lokasi
              </Button>
            </CardBody>
          </Card>
          <Card className="section-muted shadow-md">
            <CardBody className="space-y-2">
              <h4 className="text-lg font-semibold text-slate-900">
                Tips sebelum datang
              </h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>Bawa pakaian yang ingin diperbaiki untuk pengecekan cepat.</li>
                <li>Diskusikan model dan ukuran yang diinginkan.</li>
                <li>Gunakan WhatsApp untuk jadwalkan waktu terbaik.</li>
              </ul>
            </CardBody>
          </Card>
        </div>
      </div>
    </section>
  );
}
