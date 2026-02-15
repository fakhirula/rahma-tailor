import { SVGProps } from "react";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  title: string;
  description: string;
  highlights: string[];
};

export type GalleryItem = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  location: string;
};

export type PageMetadata = {
  title: string;
  description: string;
  keywords: string[];
};
