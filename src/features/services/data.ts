export type Service = { slug: string; name: string; summary: string; description: string; duration: string; number: string };
export const services: Service[] = [
  { slug: "eye-exam", name: "Comprehensive eye exam", summary: "A routine assessment of your vision and eye health.", description: "Explore what a routine eye exam may involve. This is sample content, not a real clinical service.", duration: "45 min", number: "01" },
  { slug: "eyewear", name: "Eyewear consultation", summary: "Explore frames and lenses for your daily routine.", description: "Learn about selecting frames, fit and everyday lens options in this fictional consultation.", duration: "30 min", number: "02" },
  { slug: "contact-lenses", name: "Contact lens consultation", summary: "An introduction to contact lens options and fit.", description: "A sample overview of contact lens consultation topics. No appointments are actually provided.", duration: "30 min", number: "03" },
];
export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
