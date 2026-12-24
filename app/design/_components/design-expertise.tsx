import styles from "../design.module.css";

const expertise = [
  {
    name: "Web Design",
    items: [
      "Creative website experiences",
      "Corporate websites",
      "Landing pages",
      "Responsive design",
      "Visual storytelling",
    ],
  },
  {
    name: "UI/UX Design",
    items: [
      "User journeys",
      "Information architecture",
      "Wireframing",
      "Prototyping",
      "Interaction design",
    ],
  },
  {
    name: "Product Design",
    items: [
      "Digital marketplaces",
      "SaaS platforms",
      "Dashboard experiences",
      "Design systems",
      "Complex workflows",
    ],
  },
  {
    name: "Design Engineering",
    items: [
      "Developer handoff",
      "Component-based thinking",
      "Responsive implementation",
      "Frontend development",
      "Design-to-code collaboration",
    ],
  },
];

export function DesignExpertise() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionInner}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>03 / Expertise</p>
            <h2 className={styles.sectionTitle}>Design craft, grounded in implementation.</h2>
          </div>
          <p className={styles.sectionIntro}>
            Figma and design competencies lead. Engineering provides a practical
            advantage from concept through delivery.
          </p>
        </div>
        <div className={styles.expertiseGrid}>
          {expertise.map((item, index) => (
            <article key={item.name} className={styles.expertiseItem}>
              <p className={styles.expertiseNumber}>
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className={styles.expertiseName}>{item.name}</h3>
              <ul className={styles.expertiseList}>
                {item.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
