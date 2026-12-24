import Image from "next/image";
import styles from "../design.module.css";

export function DesignAbout() {
  return (
    <section id="about" className={styles.sectionAlt}>
      <div className={styles.aboutGrid}>
        <div className={styles.portrait}>
          <Image
            src="/assets/my_picture.jpg"
            alt="Joseph Godfrey professional headshot"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className={styles.portraitImage}
          />
        </div>
        <div className={styles.aboutCopy}>
          <p className={styles.eyebrow}>02 / About me</p>
          <h2 className={styles.sectionTitle}>
            A creative mindset with a technical foundation.
          </h2>
          <div className={styles.aboutText}>
            <p>
              I&apos;m Joseph Godfrey, a multidisciplinary Web and Product
              Designer with experience across fintech, technology, real estate,
              education and digital platforms.
            </p>
            <p>
              My background in frontend engineering allows me to approach design
              with a deeper understanding of responsive layouts, interaction
              patterns, accessibility and technical implementation.
            </p>
            <p>
              I enjoy transforming complex requirements into visually compelling,
              intuitive experiences that serve both users and business objectives.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
