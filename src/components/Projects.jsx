import { useState } from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { categories, filterProjects } from '../data'

export default function Projects() {
  const [selected, setSelected] = useState(categories[0])
  const visibleProjects = filterProjects(selected)
  return (
    <section className="shell section" id="projects" aria-labelledby="projects-title">
      <div className="section-header">
        <div>
          <p className="eyebrow">01 / SELECTED WORK</p>
          <h2 id="projects-title">From ideas to products.</h2>
        </div>
        <p>A selection of personal projects and a live SaaS product, with a closer look at the problem each solves.</p>
      </div>
      <div className="filters" role="group" aria-label="Filter projects">
        {categories.map(category => (
          <button key={category} type="button" aria-pressed={selected === category} onClick={() => setSelected(category)}>{category}</button>
        ))}
      </div>
      <p className="results-label" aria-live="polite">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}</p>
      <div className="project-grid">
        {visibleProjects.map(project => (
          <article className={project.id === 'returnsaver' ? 'project featured' : 'project'} key={project.id}>
            <div className={'diagram ' + project.graphic} aria-hidden="true">
              <span className="diagram-counter">/{project.number}</span>
              <span className="diagram-kicker">CONCEPT / FLOW</span>
              <strong>{project.graphicTitle}</strong>
              <div className="diagram-flow">
                {project.graphicSteps.map((step, index) => (
                  <div className="diagram-step" key={step}>
                    <span className="step-index">{String(index + 1).padStart(2, '0')}</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
              <span className="diagram-note">Conceptual illustration</span>
            </div>
            <div className="project-content">
              <p className="project-label">{project.label}</p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="tags" aria-label={project.name + ' technologies'}>
                {project.tech.map(item => <li key={item}>{item}</li>)}
              </ul>
              <details className="case-study">
                <summary>Read case study</summary>
                <dl>
                  <dt>Problem</dt><dd>{project.problem}</dd>
                  <dt>Approach</dt><dd>{project.approach}</dd>
                  <dt>Explore the work</dt><dd>{project.evidence}</dd>
                </dl>
              </details>
              <div className="project-links">
                {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" /> Source code <span className="sr-only">for {project.name} (opens in a new tab)</span></a>}
                {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Product website <FaExternalLinkAlt aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
                {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">Example report <FaExternalLinkAlt aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
