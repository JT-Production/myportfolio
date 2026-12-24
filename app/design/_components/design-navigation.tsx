import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import styles from "../design.module.css";

const navigationItems = [
  { label: "Selected Work", href: "#selected-work" },
  { label: "About", href: "#about" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
];

export function DesignNavigation() {
  return (
    <header className={styles.navigation}>
      <div className={styles.navigationInner}>
        <Link href="/" className={styles.logoLink} aria-label="Joey home">
          <Image
            src="/assets/joey_logo.png"
            alt="Joey"
            width={1000}
            height={1000}
            className={styles.logo}
            priority
          />
        </Link>

        <nav className={styles.desktopNavigation} aria-label="Design portfolio">
          {navigationItems.map((item) => (
            <a key={item.href} href={item.href} className={styles.navigationLink}>
              {item.label}
            </a>
          ))}
          <Link href="/projects" className={styles.navigationSecondary}>
            Engineering Portfolio
          </Link>
        </nav>

        <details className={styles.mobileNavigation}>
          <summary className={styles.mobileSummary} aria-label="Open navigation">
            <Menu aria-hidden="true" />
          </summary>
          <nav className={styles.mobilePanel} aria-label="Design portfolio">
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={styles.mobileLink}
              >
                {item.label}
              </a>
            ))}
            <Link href="/projects" className={styles.mobileLink}>
              Engineering Portfolio
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
