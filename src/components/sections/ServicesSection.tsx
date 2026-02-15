import { Card, CardBody } from "@heroui/card";

import { siteContent } from "@/constants/siteContent";

export default function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 py-12 md:py-16">
      <div className="space-y-3">
        <h2 className="text-3xl font-semibold text-slate-900">Layanan Kami</h2>
        <p className="max-w-2xl text-slate-600">
          Rahma Tailor menghadirkan layanan jahit dan vermak pakaian untuk warga
          Cilodong, Kota Depok. Pilih layanan yang sesuai kebutuhan Anda.
        </p>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {siteContent.services.map((service) => (
          <Card key={service.title} className="section-surface shadow-md">
            <CardBody className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {service.description}
                </p>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        ))}
      </div>
    </section>
  );
}
