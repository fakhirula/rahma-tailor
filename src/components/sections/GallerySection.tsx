import { Card, CardBody } from "@heroui/card";

import { siteContent } from "@/constants/siteContent";

export default function GallerySection() {
  return (
    <section id="gallery" className="scroll-mt-24 py-12 md:py-16">
      <div className="space-y-3">
        <h2 className="text-3xl font-semibold text-slate-900">Galeri</h2>
        <p className="max-w-2xl text-slate-600">
          Beberapa momen proses jahit dan vermak di Rahma Tailor, Cilodong Depok.
        </p>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {siteContent.galleryItems.map((item) => (
          <Card key={item.title} className="overflow-hidden shadow-md">
            <img
              alt={item.imageAlt}
              className="h-40 w-full object-cover"
              src={item.imageSrc}
            />
            <CardBody className="space-y-2">
              <h3 className="text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600">{item.description}</p>
            </CardBody>
          </Card>
        ))}
      </div>
    </section>
  );
}
