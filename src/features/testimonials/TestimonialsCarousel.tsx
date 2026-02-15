import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { useMemo, useState } from "react";

import { siteContent } from "@/constants/siteContent";

export default function TestimonialsCarousel() {
  const testimonials = siteContent.testimonials;
  const [activeIndex, setActiveIndex] = useState(0);

  const activeTestimonial = useMemo(
    () => testimonials[activeIndex],
    [activeIndex, testimonials],
  );

  const handleNext = () => {
    setActiveIndex((prev: number) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex(
      (prev: number) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  return (
    <Card className="section-surface shadow-lg">
      <CardBody className="space-y-6">
        <p className="text-lg text-slate-700">“{activeTestimonial.quote}”</p>
        <div>
          <p className="text-base font-semibold text-slate-900">
            {activeTestimonial.name}
          </p>
          <p className="text-sm text-slate-500">
            {activeTestimonial.role} · {activeTestimonial.location}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="bordered" onPress={handlePrev}>
            Sebelumnya
          </Button>
          <Button size="sm" color="primary" onPress={handleNext}>
            Berikutnya
          </Button>
        </div>
        <div className="flex gap-2">
          {testimonials.map((item, index) => (
            <span
              key={item.name}
              className={`h-2 w-2 rounded-full ${
                index === activeIndex ? "bg-slate-800" : "bg-slate-300"
              }`}
            />
          ))}
        </div>
      </CardBody>
    </Card>
  );
}
