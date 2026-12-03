import Link from "next/link";
import { navigation, site } from "@/lib/site";
import styles from "./SiteHeader.module.css";
export function SiteHeader() {
  return <header className={styles.header}><div className={`container ${styles.inner}`}>
    <Link href="/" className={styles.brand}><span className={styles.mark} aria-hidden="true">◉</span>{site.name}</Link>
    <nav aria-label="Main navigation" className={styles.nav}>
      {navigation.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
    </nav>
  </div></header>;
}
