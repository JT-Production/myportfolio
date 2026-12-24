import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import styles from "../design.module.css";

export function DesignHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.availability}>
            <span aria-hidden="true" />
            Open to remote design opportunities
          </p>
          <h1 className={styles.heroTitle}>
            I design distinctive websites and intuitive digital experiences.
          </h1>
          <p className={styles.heroDescription}>
            I&apos;m Joseph Godfrey, a Web and Product Designer with a frontend
            engineering background. I combine creative direction, thoughtful
            user experiences and technical understanding to bring digital
            products from concept to implementation.
          </p>
          <div className={styles.heroActions}>
            <a href="#selected-work" className={styles.primaryButton}>
              Explore my work <ArrowDownRight aria-hidden="true" />
            </a>
            <a href="#contact" className={styles.secondaryButton}>
              Get in touch <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className={styles.heroIndex} aria-hidden="true">
          <span>Designer</span>
          <span>Developer</span>
          <span>Creative Partner</span>
        </div>
      </div>
    </section>
  );
}
