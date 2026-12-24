import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { socials } from "../../../constants/socials";
import styles from "../design.module.css";

export function DesignContact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.contactGrid}>
        <div>
          <p className={styles.eyebrow}>06 / Contact</p>
          <h2 className={styles.contactHeading}>
            Let&apos;s create something exceptional.
          </h2>
        </div>
        <div className={styles.contactCopy}>
          <p>
            I&apos;m open to collaborating with creative agencies, ambitious
            brands and product teams to create thoughtful digital experiences.
          </p>
          <div className={styles.contactActions}>
            <a
              href="mailto:joeyofficial707@gmail.com"
              className={styles.primaryButton}
            >
              <Mail aria-hidden="true" /> Send an email
            </a>
            <Link href="/projects" className={styles.secondaryButton}>
              View engineering portfolio <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          {socials.length > 0 && (
            <div className={styles.socialList}>
              {socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.platform} <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
          <a
            href="mailto:joeyofficial707@gmail.com"
            className={styles.contactEmail}
          >
            joeyofficial707@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
