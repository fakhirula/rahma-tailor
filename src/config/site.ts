export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Rahma Tailor",
  description:
    "Jasa jahit dan vermak pakaian di Cilodong, Kota Depok dengan pelayanan rapi dan cepat.",
  navItems: [
    {
      label: "Beranda",
      href: "#hero",
    },
    {
      label: "Layanan",
      href: "#services",
    },
    {
      label: "Tentang",
      href: "#about",
    },
    {
      label: "Galeri",
      href: "#gallery",
    },
    {
      label: "Testimoni",
      href: "#testimonials",
    },
    {
      label: "Hubungi",
      href: "#contact",
    },
  ],
  links: {
    whatsapp: "https://wa.me/6282111244620",
    maps: "https://www.google.com/maps/search/?api=1&query=Cilodong%2C%20Kota%20Depok",
  },
};
