import { useState } from 'react'
import { FaGithub, FaExternalLinkAlt, FaCodeBranch, FaLayerGroup, FaSearch, FaCheckCircle, FaListUl, FaChartBar, FaArrowRight } from 'react-icons/fa'
import { categories, filterProjects } from '../data'
import { categoryLabel, localProject } from '../i18n'
import { useLanguage } from '../language'

const reviewLinks = {
  'user-management': 'https://github.com/omerkr0/user-management-app/pull/1',
  'star-wars': 'https://github.com/omerkr0/star-wars-app/pull/5',
  'quiz': 'https://github.com/omerkr0/react-quiz-app/pull/1',
  'todo': 'https://github.com/omerkr0/react-todo-app/pull/1',
}
const evidenceIcon = { analytics: FaChartBar, records: FaLayerGroup, orbit: FaSearch, quiz: FaCheckCircle, tasks: FaListUl }

export default function Projects() {
  const [selected, setSelected] = useState(categories[0])
  const { language, t } = useLanguage()
  const visibleProjects = filterProjects(selected).map(project => localProject(project, language))
  return (
    <section className="shell section" id="projects" aria-labelledby="projects-title">
      <div className="section-header">
        <div>
          <p className="eyebrow">{t.portfolioWorkLabel}</p>
          <h2 id="projects-title">{t.workHeading}</h2>
        </div>
        <p>{t.workIntro}</p>
      </div>
      <div className="filter-bar">
        <div className="filters" role="group" aria-label={t.filter}>
          {categories.map(category => (
            <button key={category} type="button" aria-pressed={selected === category} onClick={() => setSelected(category)}>{categoryLabel(category,t)}</button>
          ))}
        </div>
        <p className="results-label" aria-live="polite">{t.projectsCount(visibleProjects.length)}</p>
      </div>
      <div className="project-grid">
        {visibleProjects.map(project => {
          const Icon = evidenceIcon[project.graphic]
          return (
          <article className={project.id === 'returnsaver' ? 'project featured' : 'project'} key={project.id}>
            <div className={'diagram ' + project.graphic} aria-hidden="true">
              <span className="diagram-counter">/{project.number}</span>
              <span className="diagram-kicker">{t.diagram}</span>
              <span className="diagram-icon"><Icon /></span>
              <strong>{project.graphicTitle}</strong>
              <div className="diagram-flow">
                {project.graphicSteps.map((step, index) => (
                  <div className="diagram-step" key={step}>
                    <span className="step-index">{String(index + 1).padStart(2, '0')}</span>
                    <span>{step}</span>
                    {index < project.graphicSteps.length - 1 && <FaArrowRight className="step-arrow"/>}
                  </div>
                ))}
              </div>
              <span className="diagram-note">{t.illustrative}</span>
            </div>
            <div className="project-content">
              <p className="project-label">{project.label}</p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="tags" aria-label={project.name + ' ' + t.technologies}>
                {project.tech.map(item => <li key={item}>{item}</li>)}
              </ul>
              <p className="evidence-excerpt"><strong>{t.evidenceLabel}</strong>{project.evidence}</p>
              <details className="case-study">
                <summary>{t.caseStudy}</summary>
                <dl>
                  <dt>{t.problem}</dt><dd>{project.problem}</dd>
                  <dt>{t.approach}</dt><dd>{project.approach}</dd>
                </dl>
              </details>
              <div className="project-links">
                {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" /> {t.source} <span className="sr-only">{t.forProject} {project.name} {t.newTab}</span></a>}
                {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">{t.product} <FaExternalLinkAlt aria-hidden="true" /><span className="sr-only"> {t.newTab}</span></a>}
                {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">{t.report} <FaExternalLinkAlt aria-hidden="true" /><span className="sr-only"> {t.newTab}</span></a>}
              </div>
              {reviewLinks[project.id] && <a className="review-link" href={reviewLinks[project.id]} target="_blank" rel="noopener noreferrer"><FaCodeBranch aria-hidden="true"/><span><b>{t.review}</b><small>{t.proposed}</small></span><FaExternalLinkAlt className="review-arrow" aria-hidden="true"/><span className="sr-only">{t.newTab}</span></a>}
            </div>
          </article>
        )})}
      </div>
    </section>
  )
}
