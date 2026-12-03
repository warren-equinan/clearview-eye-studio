import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/PageIntro";
import { LocationList } from "@/features/locations/LocationList";
export const metadata: Metadata = { title: "Locations" };
export default function LocationsPage() { return <><PageIntro eyebrow="Our studios" title="Find a studio.">Three fictional branches in Metro Manila. These are not real business listings.</PageIntro><section className="section container"><LocationList/></section></>; }
