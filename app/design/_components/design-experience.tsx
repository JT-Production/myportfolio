import { experiences } from "../../../constants/experience";
import styles from "../design.module.css";

const designExperienceIds = ["2", "3", "4", "6"];

export function DesignExperience() {
  const designExperience = experiences.filter((experience) =>
    designExperienceIds.includes(experience.id),
  );

  return (
    <section className={styles.section}>
      <div className={styles.sectionInner}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>05 / Professional experience</p>
            <h2 className={styles.sectionTitle}>A multidisciplinary design trajectory.</h2>
          </div>
          <p className={styles.sectionIntro}>
            Selected roles and contract work drawn from the existing portfolio
            experience record.
          </p>
        </div>
        <div className={styles.experienceList}>
          {designExperience.map((experience) => (
            <article key={experience.id} className={styles.experienceItem}>
              <p className={styles.experienceYear}>{experience.year}</p>
              <div>
                <h3 className={styles.experienceCompany}>
                  {experience.company}
                </h3>
                <p className={styles.experienceRole}>{experience.role}</p>
              </div>
              <p className={styles.experienceDescription}>
                {experience.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
