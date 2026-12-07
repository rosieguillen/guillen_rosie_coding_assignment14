import React from 'react';
import { Card, Img } from '../library';
export function Tag({ children }) {
  return <span className="tag">{children}</span>;
}
export function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
export function ProjectCard({ project }) {
  return (
    <Card
      className="project"
      heading={project.title}
      description={project.description}
    >
      <Img
        className="project-image"
        src={project.image}
        alt={project.alt}
        width="720"
        height="440"
        loading="lazy"
        backgroundColor="#f3f7f4"
      />
      <div className="tags">
        {project.tech.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      <div className="card-links">
        <a href={`/work/${project.id}`}>Project details</a>
        <a href={project.link}>
          GitHub repository<span className="sr-only"> for {project.title}</span>
        </a>
      </div>
    </Card>
  );
}
export function ResourceCard({ icon, title, summary, link }) {
  return (
    <Card className="resource" heading={title} description={summary}>
      <span className="resource-icon" aria-hidden="true">
        {icon}
      </span>
      <a href={link}>Visit {title}</a>
    </Card>
  );
}
