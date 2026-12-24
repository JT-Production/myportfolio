import styles from "../design.module.css";

const processSteps = [
  {
    title: "Discover",
    description:
      "Understand the business, audience, requirements and underlying problem.",
  },
  {
    title: "Define",
    description:
      "Structure user journeys, information architecture and the overall experience.",
  },
  {
    title: "Design",
    description:
      "Explore visual concepts, develop responsive interfaces and create interactive prototypes.",
  },
  {
    title: "Deliver",
    description:
      "Prepare organised design systems, developer-ready assets and documentation for implementation.",
  },
];

export function DesignProcess() {
  return (
    <section id="approach" className={styles.sectionAlt}>
      <div className={styles.sectionInner}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>04 / My design approach</p>
            <h2 className={styles.sectionTitle}>
              From understanding the problem to crafting the experience.
            </h2>
          </div>
        </div>
        <ol className={styles.processGrid}>
          {processSteps.map((step, index) => (
            <li key={step.title} className={styles.processItem}>
              <span className={styles.processNumber}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className={styles.processName}>{step.title}</h3>
              <p className={styles.processDescription}>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
