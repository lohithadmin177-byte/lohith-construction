import { OPTIMIZED_MEDIA } from '../constants/optimizedMedia';
import { PORTFOLIO_PROJECTS, WHATSAPP_URL } from '../constants/siteData';

export default function ProjectsPortfolio() {
  const buildProjectWhatsAppLink = (projectName) =>
    `${WHATSAPP_URL}?text=${encodeURIComponent(
      `Hi Lohith Construction, I am interested in knowing more about the "${projectName}" project.`
    )}`;

  const repeatedProjects = [
    ...PORTFOLIO_PROJECTS,
    ...PORTFOLIO_PROJECTS,
    ...PORTFOLIO_PROJECTS,
    ...PORTFOLIO_PROJECTS,
  ];

  return (
    <section className="projects-portfolio" id="portfolio">
      <div className="portfolio-header">
        <h2 className="portfolio-title">PROJECT PORTFOLIO</h2>
      </div>
      <div className="portfolio-marquee-container">
        <div className="portfolio-marquee-track">
          {repeatedProjects.map((project, index) => {
            const media = OPTIMIZED_MEDIA[project.image];
            return (
              <a
                key={`${project.id}-${index}`}
                href={buildProjectWhatsAppLink(project.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-card"
              >
                <div className="portfolio-img-wrapper">
                  <img
                    src={media ? media.src : project.image}
                    srcSet={media ? media.srcSet : undefined}
                    sizes="(max-width: 768px) 280px, 320px"
                    width={media?.width}
                    height={media?.height}
                    alt={project.name}
                    className="portfolio-img"
                    loading="lazy"
                    decoding="async"
                  />
                  {project.isSoldOut && (
                    <div className="portfolio-soldout-badge">SOLD OUT</div>
                  )}
                  {project.isReadyToMoveIn && (
                    <div className="portfolio-ready-badge">Ready to Move In</div>
                  )}
                </div>
                <div className="portfolio-details">
                  <h3 className="portfolio-headline">{project.name}</h3>
                  <span className="portfolio-location">📍 {project.location}</span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
