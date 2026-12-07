import React, { useState } from 'react';
import { Section, Tag, ProjectCard, ResourceCard } from './components';
import {
  Button,
  Card,
  Dropdown,
  HeroImage,
  Img,
  Label,
  RadioButton,
  Table,
  TableCell,
  TableFooter,
  TableHeader,
  TableRow,
  Text,
} from './library';
import { projects, resources } from './data';
const navItems = [
  ['/', 'Home'],
  ['/work', 'Work'],
  ['/skills', 'Skills'],
  ['/resources', 'Resources'],
  ['/setup', 'My setup'],
  ['/components', 'Components'],
];
function PageIntro({ title, children }) {
  return (
    <div className="page-intro">
      <h1>{title}</h1>
      <p>{children}</p>
    </div>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">WEB DEVELOPMENT PORTFOLIO</p>
        <h1>Hi, I’m Rosie Guillen.</h1>
        <Text
          text="Welcome to my portfolio. Explore my coursework, the tools I use, and the components behind this website."
          backgroundColor="transparent"
        />
        <a className="button" href="/work">
          View my work
        </a>
      </section>
      <Section title="Featured work">
        <div className="projects">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </Section>
      <Section title="About this portfolio">
        <p>
          I built this site with Create React App and reused my Assignment 12
          component library. The pages cover my work, skills, useful resources,
          and developer setup.
        </p>
        <p>
          <a href="/components">Explore the component library</a> or{' '}
          <a href="/setup">see my developer setup</a>.
        </p>
      </Section>
    </>
  );
}
function Work() {
  const [category, setCategory] = useState('All');
  const visible = projects.filter(
    (p) => category === 'All' || p.category === category,
  );
  return (
    <>
      <PageIntro title="Work">
        A selection of projects from my GitHub repositories. The images are
        project illustrations.
      </PageIntro>
      <div className="filters">
        <Label
          htmlFor="project-filter"
          text="Filter projects"
          backgroundColor="transparent"
        />
        <Dropdown
          id="project-filter"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          options={['All', 'React', 'Web'].map((x) => ({ label: x, value: x }))}
        />
        <span role="status">
          {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        </span>
      </div>
      <Section title="Coursework">
        <div className="projects">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </Section>
    </>
  );
}
function ProjectDetail({ project }) {
  return (
    <>
      <div className="page-intro">
        <a href="/work">Back to work</a>
        <h1>{project.title}</h1>
      </div>
      <div className="detail">
        <HeroImage
          src={project.image}
          alt={project.alt}
          heading="Project overview"
          description={project.description}
          backgroundColor="#f3f7f4"
        />
        <p className="image-note">Project illustration</p>
        <h2>What the project includes</h2>
        <p>{project.details}</p>
        <h2>What it shows</h2>
        <p>{project.learning}</p>
        <div className="tags">
          {project.tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <a className="button" href={project.link}>
          View source on GitHub
        </a>
      </div>
    </>
  );
}
function Skills() {
  return (
    <>
      <PageIntro title="Skills">
        Languages, frameworks, and tools used across my coursework and this
        portfolio.
      </PageIntro>
      <Section title="Languages and frameworks">
        <div className="tags">
          {[
            'HTML',
            'CSS',
            'JavaScript',
            'TypeScript',
            'React',
            'Styled Components',
          ].map((x) => (
            <Tag key={x}>{x}</Tag>
          ))}
        </div>
        <p>
          I use HTML and CSS for page structure and styling, JavaScript for
          interactions, and React components to build reusable interfaces.
        </p>
      </Section>
      <Section title="Development tools">
        <Table aria-label="Development tools and their purpose">
          <TableHeader backgroundColor="#edf3ee">
            <TableRow>
              <TableCell header>Tool</TableCell>
              <TableCell header>How it is used</TableCell>
            </TableRow>
          </TableHeader>
          <tbody>
            {[
              ['VS Code', 'Editing and formatting source files'],
              ['Git and GitHub', 'Version control and repository hosting'],
              ['Storybook', 'Documenting and previewing components'],
              [
                'ESLint and Prettier',
                'Checking code and keeping formatting consistent',
              ],
              ['Husky', 'Running checks before a commit'],
              ['Docker and Nginx', 'Serving the production build'],
              [
                'GitHub Actions',
                'Automating tests, builds, and image delivery',
              ],
            ].map(([tool, purpose]) => (
              <TableRow key={tool}>
                <TableCell header scope="row">
                  {tool}
                </TableCell>
                <TableCell>{purpose}</TableCell>
              </TableRow>
            ))}
          </tbody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={2}>
                These tools support the development and delivery process.
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </Section>
    </>
  );
}
function Resources() {
  return (
    <>
      <PageIntro title="Resources">
        References I can return to while building and improving web projects.
      </PageIntro>
      <Section title="Documentation">
        <div className="resources">
          {resources.map((r) => (
            <ResourceCard key={r.title} {...r} />
          ))}
        </div>
      </Section>
    </>
  );
}
function Setup() {
  return (
    <>
      <PageIntro title="Developer Setup">
        The project includes these VS Code settings and extensions. The terminal
        and font settings can be adjusted to match my computer.
      </PageIntro>
      <Section title="My workspace">
        <div className="setup">
          <Card
            heading="Visual Studio Code"
            description="Format on save, a two-space tab size, and the ESLint and Prettier extensions. The settings are included in .vscode/settings.json."
          />
          <Card
            heading="PowerShell"
            description="An integrated terminal for running npm scripts, Docker commands, and Git. Commands are run from the project folder."
          />
          <Card
            heading="Cascadia Code"
            description="The configured editor font uses 14px text and ligatures. Consolas is the fallback if Cascadia Code is not installed."
          />
        </div>
      </Section>
      <Section title="My development process">
        <ol>
          <li>Make a change in a reusable component or page.</li>
          <li>
            Preview components in Storybook and check the website in the
            browser.
          </li>
          <li>Run formatting, lint, type, and unit-test checks.</li>
          <li>Build and run the production container on port 5575.</li>
          <li>
            Use GitHub Actions to repeat the checks and deliver a versioned
            image.
          </li>
        </ol>
      </Section>
    </>
  );
}
function Components() {
  const [disabled, setDisabled] = useState(false);
  const [message, setMessage] = useState('Try the button below.');
  return (
    <>
      <PageIntro title="Component Library">
        These components come from my Assignment 12 library and are reused
        across this portfolio. All 13 original components have Storybook
        stories.
      </PageIntro>
      <Section title="Interactive controls">
        <fieldset>
          <legend>Preview state</legend>
          <RadioButton
            name="preview-state"
            label="Enabled"
            checked={!disabled}
            onChange={() => setDisabled(false)}
          />
          <RadioButton
            name="preview-state"
            label="Disabled"
            checked={disabled}
            onChange={() => setDisabled(true)}
          />
        </fieldset>
        <div className="demo-controls">
          <Button
            label="Try a component"
            backgroundColor="#286347"
            disabled={disabled}
            onClick={() =>
              setMessage('The reusable Button component is working.')
            }
          />
          <Text text={message} role="status" backgroundColor="#f3f7f4" />
        </div>
      </Section>
      <Section title="Cards, images, and text">
        <div className="projects">
          <Card
            heading="Reusable card"
            description="This same Card component wraps work entries, resources, and setup information."
            disabled={disabled}
          />
          <Img
            src="/assets/components.svg"
            alt="Illustration of reusable interface components"
            disabled={disabled}
          />
        </div>
        <Text
          text="The Text component provides consistent spacing and readable text."
          disabled={disabled}
        />
      </Section>
      <Section title="How the library is reused">
        <p>
          Button powers this demo. Card wraps content across the site. Dropdown
          and Label filter projects. Img displays work illustrations. HeroImage
          introduces project details. Table, TableHeader, TableRow, TableCell,
          and TableFooter organize skills. RadioButton controls this preview,
          and Text introduces the portfolio.
        </p>
        <p>
          <a href="/storybook/">Open Storybook</a> to view component props,
          default examples, and disabled states.
        </p>
        <p>
          <a href="https://github.com/rosieguillen/guillen_rosie_coding_assignment12">
            View the original Assignment 12 library
          </a>
          .
        </p>
      </Section>
    </>
  );
}
export default function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  let page;
  const project = projects.find((p) => path === `/work/${p.id}`);
  if (project) page = <ProjectDetail project={project} />;
  else
    page = {
      '/': <Home />,
      '/work': <Work />,
      '/skills': <Skills />,
      '/resources': <Resources />,
      '/setup': <Setup />,
      '/components': <Components />,
    }[path] || (
      <PageIntro title="Page not found">
        Please <a href="/">return to the home page</a>.
      </PageIntro>
    );
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="header">
        <a className="brand" href="/">
          Rosie Guillen
        </a>
        <nav aria-label="Main navigation">
          {navItems.map(([href, label]) => (
            <a
              key={href}
              href={href}
              aria-current={
                path === href || (href === '/work' && project)
                  ? 'page'
                  : undefined
              }
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
      <main id="main" tabIndex="-1">
        {page}
      </main>
      <footer>
        <p>Rosie Guillen · Coursework portfolio</p>
        <a href="#main">Back to top</a>
      </footer>
    </>
  );
}
