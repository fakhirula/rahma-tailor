import TestimonialsCarousel from "@/features/testimonials/TestimonialsCarousel";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="scroll-mt-24 py-12 md:py-16">
      <div className="space-y-3">
        <h2 className="text-3xl font-semibold text-slate-900">Testimoni</h2>
        <p className="max-w-2xl text-slate-600">
          Cerita pelanggan Rahma Tailor yang puas dengan hasil jahitan kami.
        </p>
      </div>
      <div className="mt-8">
        <TestimonialsCarousel />
      </div>
    </section>
  );
}
