import SectionHead from "../components/SectionHead.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { useI18n } from "../i18n/index.jsx";
import { projects } from "../config/portfolio.js";
import "./Portfolio.css";

export default function Portfolio() {
  const { t } = useI18n();

  return (
    <section className="section portfolio" id="portfolio" aria-labelledby="portfolio-title">
      <div className="container">
        <SectionHead
          id="portfolio-title"
          label={t("portfolio.label")}
          title={t("portfolio.title")}
          text={t("portfolio.text")}
        />
        <ul className="portfolio__grid">
          {projects.map((project, i) => (
            <li key={project.id} className="reveal" style={{ "--reveal-delay": `${i * 0.08}s` }}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
