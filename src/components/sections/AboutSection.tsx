import { Card, CardBody } from "@heroui/card";

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-12 md:py-16">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="section-surface shadow-lg">
          <CardBody className="space-y-4">
            <h2 className="text-3xl font-semibold text-slate-900">
              Tentang Rahma Tailor
            </h2>
            <p className="text-slate-600">
              Rahma Tailor adalah jasa jahit dan vermak pakaian yang berlokasi di
              Cilodong, Kota Depok. Kami membantu pelanggan tampil rapi dan
              percaya diri dengan ukuran yang pas dan jahitan halus.
            </p>
            <p className="text-slate-600">
              Setiap pesanan dikerjakan secara teliti, mulai dari pengukuran,
              pemilihan benang, hingga finishing. Kami menjaga kualitas agar
              pakaian tetap nyaman dipakai.
            </p>
          </CardBody>
        </Card>
        <div className="space-y-4">
          <div className="section-muted rounded-2xl p-6 shadow-md">
            <h3 className="text-xl font-semibold text-slate-900">
              Kenapa pilih kami?
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>Pengukuran detail agar jatuh pakaian terlihat pas.</li>
              <li>Komunikasi mudah via WhatsApp dengan respon cepat.</li>
              <li>Hasil rapi untuk pakaian kerja, kasual, hingga formal.</li>
              <li>Lokasi strategis di Cilodong, mudah dijangkau warga Depok.</li>
            </ul>
          </div>
          <div className="section-muted rounded-2xl p-6 shadow-md">
            <h3 className="text-xl font-semibold text-slate-900">
              Komitmen layanan
            </h3>
            <p className="mt-3 text-sm text-slate-600">
              Kami berkomitmen menyelesaikan pesanan sesuai jadwal, memberikan
              saran terbaik tentang bahan, serta menjaga kualitas jahitan agar
              tahan lama.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
