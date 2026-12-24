import Link from "next/link";
import { DesignAbout } from "./_components/design-about";
import { DesignContact } from "./_components/design-contact";
import { DesignExperience } from "./_components/design-experience";
import { DesignExpertise } from "./_components/design-expertise";
import { DesignHero } from "./_components/design-hero";
import { DesignNavigation } from "./_components/design-navigation";
import { DesignProcess } from "./_components/design-process";
import { SelectedWork } from "./_components/selected-work";
import styles from "./design.module.css";

export default function DesignPage() {
  return (
    <div className={styles.page} data-design-route>
      <DesignNavigation />
      <main>
        <DesignHero />
        <SelectedWork />
        <DesignAbout />
        <DesignExpertise />
        <DesignProcess />
        <DesignExperience />
        <DesignContact />
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p>Joseph Godfrey / Web & Product Designer</p>
          <Link className={styles.footerLink} href="/">
            View engineering portfolio
          </Link>
        </div>
      </footer>
    </div>
  );
}
