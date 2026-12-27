"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { usePublicContent } from "../../../hooks/usePublicContent";
import { ContentRecord } from "../../../lib/firebase/content";
import { toProject } from "../../../lib/content/project";
import { projects as fallbackProjects } from "../../../constants/projects";
import type { Project } from "../../../types";
import { optimizedCloudinaryUrl } from "../../../lib/cloudinary/imageUrl";
import {
  getDesignProjects,
  mobileDesignProjects,
  type DesignProject,
} from "../_data/featured-projects";
import styles from "../design.module.css";
import { DesignProjectCard } from "./design-project-card";

export function SelectedWork() {
  const [activeTab, setActiveTab] = useState<"web" | "mobile">("web");
  const { records } = usePublicContent<ContentRecord>(
    "projects",
    fallbackProjects,
  );
  const sourceProjects = records
    .map(toProject)
    .filter((project): project is Project => project !== null);
  const projects: DesignProject[] = getDesignProjects(sourceProjects);
  const featured = projects.find((item) => item.featured);
  const remaining = projects.filter((item) => item !== featured);
  const isWebTab = activeTab === "web";

  return (
    <section id="selected-work" className={styles.section}>
      <div className={styles.sectionInner}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>01 / Selected work</p>
            <h2 className={styles.sectionTitle}>A curated selection of design work.</h2>
          </div>
          <p className={styles.sectionIntro}>
            {isWebTab
              ? "Five projects across creative websites, real estate, education, marketplaces and enterprise fintech."
              : "Four phone-first experiences across finance, payments and marketplaces."}
          </p>
        </div>

        <div className={styles.projectTabs} aria-label="Design project type">
          <button
            type="button"
            className={`${styles.projectTab} ${
              isWebTab ? styles.projectTabActive : ""
            }`}
            aria-pressed={isWebTab}
            onClick={() => setActiveTab("web")}
          >
            Web & product
          </button>
          <button
            type="button"
            className={`${styles.projectTab} ${
              !isWebTab ? styles.projectTabActive : ""
            }`}
            aria-pressed={!isWebTab}
            onClick={() => setActiveTab("mobile")}
          >
            Mobile design
          </button>
        </div>

        <div className={styles.projectTabPanel} aria-live="polite">
          {isWebTab ? (
            <>
              {featured && (
                <DesignProjectCard
                  item={featured}
                  index={projects.indexOf(featured)}
                />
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
            </>
          ) : (
            <div className={styles.mobileProjectGrid}>
              {mobileDesignProjects.map((item, index) => (
                <article
                  key={item.name}
                  className={styles.mobileProjectCard}
                >
                  <div className={styles.mobileProjectVisual}>
                    <Image
                      src={optimizedCloudinaryUrl(item.coverImage, 1200)}
                      alt={item.coverAlt}
                      fill
                      sizes="(max-width: 860px) 100vw, 50vw"
                      className={styles.mobileProjectImage}
                    />
                  </div>
                  <div className={styles.mobileProjectContent}>
                    <p className={styles.mobileProjectNumber}>
                      {String(index + 1).padStart(2, "0")} / {item.category}
                    </p>
                    <h3 className={styles.mobileProjectName}>{item.name}</h3>
                    <div className={styles.mobileProjectActions}>
                      {item.projectId && (
                        <Link
                          href={`/projects/${item.projectId}`}
                          className={styles.mobileProjectLink}
                        >
                          View case study <ArrowUpRight aria-hidden="true" />
                        </Link>
                      )}
                      {item.previewUrl ? (
                        <a
                          href={item.previewUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.mobileProjectLink}
                        >
                          Live preview <ExternalLink aria-hidden="true" />
                        </a>
                      ) : (
                        <span className={styles.mobileProjectPending}>
                          Live preview link pending
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
