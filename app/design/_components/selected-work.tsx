import type { DesignProject } from "../_data/featured-projects";
import styles from "../design.module.css";
import { DesignProjectCard } from "./design-project-card";

export function SelectedWork({ projects }: { projects: DesignProject[] }) {
  const featured = projects.find((item) => item.featured);
  const remaining = projects.filter((item) => item !== featured);

  return (
    <section id="selected-work" className={styles.section}>
      <div className={styles.sectionInner}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>01 / Selected work</p>
            <h2 className={styles.sectionTitle}>A curated selection of design work.</h2>
          </div>
          <p className={styles.sectionIntro}>
            Five projects across creative websites, real estate, education,
            marketplaces and enterprise fintech.
          </p>
        </div>

        {featured && (
          <DesignProjectCard item={featured} index={projects.indexOf(featured)} />
        )}

        <div className={styles.projectGrid}>
          {remaining.map((item) => (
            <DesignProjectCard
              key={item.project.id}
              item={item}
              index={projects.indexOf(item)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
