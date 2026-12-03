import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
import { services } from "@/features/services/data";
import { ServiceCard } from "@/features/services/ServiceCard";
export const metadata: Metadata = { title: "Services" };
export default function ServicesPage() { return <><PageIntro eyebrow="Our services" title="Explore your options.">Browse our fictional service catalogue.</PageIntro><section className="section container"><div className="card-grid">{services.map((s) => <ServiceCard service={s} key={s.slug}/>)}</div></section></>; }
