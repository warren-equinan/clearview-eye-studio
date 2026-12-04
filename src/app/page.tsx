import Link from "next/link";
import { services } from "@/features/services/data";
import { ServiceCard } from "@/features/services/ServiceCard";
export default function Home() {
  return <><section className="hero"><div className="container hero-grid"><div>
    <p className="eyebrow">Everyday vision · Fictional demo</p><h1>A clearer vision for a brighter tomorrow.</h1><p className="lede">Experience a better way to care for your vision, with expert guidance and personalized eyewear solutions.</p><div className="actions"><Link className="button" href="/services">Explore services</Link><Link className="button secondary" href="/locations">Find a studio</Link></div>
  </div><div className="hero-art" aria-hidden="true"><div className="lens lens-one"/><div className="lens lens-two"/><div className="hero-art-label">CLEARVIEW<span>VISION / EVERYDAY</span></div></div></div></section>
  <section className="section container"><p className="eyebrow">What we offer</p><h2>Care for your everyday vision</h2><div className="card-grid">{services.map((service) => <ServiceCard key={service.slug} service={service}/>)}</div></section>
  <section className="section tint"><div className="container split"><div><p className="eyebrow">Meet Clearview</p><h2>Simple, thoughtful eye-care experiences.</h2></div><div><p>This is a fictional website built to exercise a real development workflow. All service and location details are sample data.</p><Link className="text-link" href="/about">About the studio →</Link></div></div></section></>;
}
