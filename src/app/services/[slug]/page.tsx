import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getService, services } from "@/features/services/data";
import { PageIntro } from "@/components/ui/PageIntro";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug); return { title: service?.name ?? "Service not found" };
}
export default async function ServiceDetail({ params }: Props) {
  const service = getService((await params).slug); if (!service) notFound();
  return <><PageIntro eyebrow="Service details" title={service.name}>{service.summary}</PageIntro><section className="section container narrow"><p>{service.description}</p><p className="muted">Illustrative duration: {service.duration}</p><div className="actions"><Link className="button" href="/contact">Ask a question</Link><Link className="text-link" href="/services">Back to services</Link></div></section></>;
}
