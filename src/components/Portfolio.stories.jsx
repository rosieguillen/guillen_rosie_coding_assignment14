import React from 'react';
import { Section, Tag, ProjectCard, ResourceCard } from './index';
import { projects, resources } from '../data';
const meta = {
  title: 'Portfolio/Compositions',
  parameters: { layout: 'padded' },
};
export default meta;
export const SectionHeading = {
  render: () => (
    <Section title="Coursework">
      <p>A reusable page section.</p>
    </Section>
  ),
};
export const TechnologyTag = { render: () => <Tag>React</Tag> };
export const WorkCard = { render: () => <ProjectCard project={projects[0]} /> };
export const DocumentationCard = {
  render: () => <ResourceCard {...resources[0]} />,
};
