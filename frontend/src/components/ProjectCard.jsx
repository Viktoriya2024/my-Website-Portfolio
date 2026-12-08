import { ArrowUpRight } from "lucide-react";
import SmartImage from "./SmartImage.jsx";
import { useI18n } from "../i18n/index.jsx";

// Reusable portfolio card. Placeholder entries render an elegant empty state.
export default function ProjectCard({ project }) {
  const { t, tx } = useI18n();

  if (project.placeholder) {
    return (
      <article className="project-card project-card--placeholder">
        <SmartImage image={null} ratio="4 / 3" className="project-card__media" />
        <div className="project-card__body">
          <h3>{t("portfolio.placeholderTitle")}</h3>
          <p className="project-card__desc">{t("portfolio.placeholderText")}</p>
        </div>
      </article>
    );
  }

  const name = tx(project.name);
  return (
    <article className="project-card">
      <SmartImage
        image={project.image ? { ...project.image, alt: project.image.alt || name } : null}
        ratio="4 / 3"
        className="project-card__media"
        sizes="(max-width: 700px) 100vw, 33vw"
      />
      <div className="project-card__body">
        <div className="project-card__top">
          {project.type && <span className="tag">{t(`portfolio.types.${project.type}`)}</span>}
          {project.category && <span className="project-card__category">{tx(project.category)}</span>}
        </div>
        <h3>{name}</h3>
        {project.description && <p className="project-card__desc">{tx(project.description)}</p>}
        {project.technologies?.length > 0 && (
          <ul className="project-card__tech" aria-label={t("portfolio.technologies")}>
            {project.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        )}
        {(project.url || project.caseStudyUrl) && (
          <div className="project-card__links">
            {project.url && (
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-link">
                {t("portfolio.visit")} <ArrowUpRight size={16} aria-hidden="true" />
                <span className="visually-hidden">: {name}</span>
              </a>
            )}
            {project.caseStudyUrl && (
              <a href={project.caseStudyUrl} className="text-link">
                {t("portfolio.caseStudy")}
                <span className="visually-hidden">: {name}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
