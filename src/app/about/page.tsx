import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
export const metadata: Metadata = { title: "About" };
export default function AboutPage() { return <><PageIntro eyebrow="About us" title="Designed around everyday life.">Clearview is a fictional eye-care brand created for engineering experiments.</PageIntro><section className="section container"><div className="split"><div><h2>Our approach</h2><p>Simple navigation, clear information, accessible forms and a consistent design system.</p></div><div className="card"><h2>Our values</h2><p>Clarity, accessibility and thoughtful digital experiences.</p><p>No real medical services are offered.</p></div></div></section></>; }
