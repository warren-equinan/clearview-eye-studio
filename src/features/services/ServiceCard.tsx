import Link from "next/link";
import type { Service } from "./data";
export function ServiceCard({ service }: { service: Service }) {
  return <article className="card"><span className="card-number">{service.number}</span><h3>{service.name}</h3><p>{service.summary}</p><div className="card-end"><span className="muted">{service.duration}</span><Link className="text-link" href={`/services/${service.slug}`}>Explore →</Link></div></article>;
}
