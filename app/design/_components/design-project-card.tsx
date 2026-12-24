import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { optimizedCloudinaryUrl } from "../../../lib/cloudinary/imageUrl";
import type { DesignProject } from "../_data/featured-projects";
import styles from "../design.module.css";

type DesignProjectCardProps = {
  item: DesignProject;
  index: number;
};

function getFigmaThumbnailUrl(previewUrl?: string) {
  if (!previewUrl) return undefined;

  try {
    const url = new URL(previewUrl);
    if (url.hostname !== "www.figma.com") return undefined;

    const segments = url.pathname.split("/").filter(Boolean);
    if (segments[0] !== "design" || !segments[1]) return undefined;

    const nodeId = url.searchParams.get("node-id") || "0-1";
    return `https://www.figma.com/file/${segments[1]}/thumbnail?node-id=${encodeURIComponent(nodeId)}&in-better-link-exp=true`;
  } catch {
    return undefined;
  }
}

export function DesignProjectCard({
  item,
  index,
}: DesignProjectCardProps) {
  const {
    project,
    displayName,
    previewUrl,
    category,
    highlights,
    featured,
  } = item;
  const imageUrl = project.image || getFigmaThumbnailUrl(previewUrl);
  const visual = imageUrl ? (
    <Image
      src={optimizedCloudinaryUrl(imageUrl, featured ? 1800 : 1200)}
      alt={`${displayName} project cover`}
      fill
      priority={featured}
      sizes={
        featured
          ? "(max-width: 1024px) 100vw, 70vw"
          : "(max-width: 768px) 100vw, 50vw"
      }
      className={styles.projectImage}
    />
  ) : (
    <div className={styles.projectVisualPending}>
      <span>Verified visual pending</span>
      <small>Project screenshot not yet provided</small>
    </div>
  );

  return (
    <article
      className={`${styles.projectCard} ${
        featured ? styles.projectCardFeatured : ""
      }`}
    >
      <div className={styles.projectLink}>
        <Link
          href={`/projects/${project.id}`}
          className={styles.projectVisualLink}
          aria-label={`View ${displayName} case study`}
        >
          <div className={styles.projectVisual}>{visual}</div>
        </Link>
        <div className={styles.projectContent}>
          <div>
            <p className={styles.projectNumber}>
              {String(index + 1).padStart(2, "0")} / {category}
            </p>
            <h3 className={styles.projectName}>{displayName}</h3>
            <p className={styles.projectRole}>{project.role.join(" / ")}</p>
          </div>
          <p className={styles.projectDescription}>{project.summary}</p>
          <ul className={styles.projectHighlights}>
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <div className={styles.projectActions}>
            <Link
              href={`/projects/${project.id}`}
              className={styles.projectCaseStudy}
            >
              View case study <ArrowUpRight aria-hidden="true" />
            </Link>
            {previewUrl && (
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.projectPreview}
                aria-label={`Preview ${displayName} live website`}
              >
                Live preview <ExternalLink aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
