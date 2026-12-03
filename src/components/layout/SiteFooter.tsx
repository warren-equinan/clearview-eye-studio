import Link from "next/link";
import { site } from "@/lib/site";
import styles from "./SiteFooter.module.css";
export function SiteFooter() {
  return <footer className={styles.footer}><div className={`container ${styles.inner}`}>
    <div><strong>{site.name}</strong><p>Fictional website · Development sandbox only.</p></div>
    <Link href="/contact">Contact us →</Link>
  </div></footer>;
}
