import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
import { ContactForm } from "@/features/contact/ContactForm";
export const metadata: Metadata = { title: "Contact" };
export default function ContactPage() { return <><PageIntro eyebrow="Get in touch" title="How can we help?">Use fictional information only. This demo does not send or store your message.</PageIntro><section className="section container narrow"><ContactForm/></section></>; }
