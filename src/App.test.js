import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';
import { projects } from './data';
function renderPage(path = '/') {
  window.history.replaceState({}, '', path);
  return render(<App />);
}
afterEach(() => window.history.replaceState({}, '', '/'));
test('navigation exposes separate pages and identifies the current page', () => {
  renderPage('/skills');
  const nav = screen.getByRole('navigation');
  expect(within(nav).getByRole('link', { name: 'Work' })).toHaveAttribute(
    'href',
    '/work',
  );
  expect(within(nav).getByRole('link', { name: 'Skills' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  expect(
    screen.getByRole('table', { name: 'Development tools and their purpose' }),
  ).toBeVisible();
});
test('each required page has its own heading and content', () => {
  const { unmount } = renderPage('/');
  expect(
    screen.getByRole('heading', { level: 1, name: 'Hi, I’m Rosie Guillen.' }),
  ).toBeVisible();
  unmount();
  for (const [path, title] of [
    ['/work', 'Work'],
    ['/skills', 'Skills'],
    ['/resources', 'Resources'],
    ['/setup', 'Developer Setup'],
    ['/components', 'Component Library'],
  ]) {
    const view = renderPage(path);
    expect(
      screen.getByRole('heading', { level: 1, name: title }),
    ).toBeVisible();
    view.unmount();
  }
});
test('project filter changes visible work and result count', () => {
  renderPage('/work');
  expect(screen.getAllByRole('article')).toHaveLength(2);
  fireEvent.change(screen.getByLabelText('Filter projects'), {
    target: { value: 'Web' },
  });
  expect(screen.getAllByRole('article')).toHaveLength(1);
  expect(
    screen.getByRole('heading', { name: 'Graphica Studio Co.' }),
  ).toBeVisible();
  expect(
    screen.queryByRole('heading', { name: 'Assignment 12: Component Library' }),
  ).not.toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent('1 project');
});
test('work cards contain descriptions, images, technologies and real source links', () => {
  renderPage('/work');
  screen.getAllByRole('article').forEach((card, index) => {
    expect(
      within(card).getByRole('img').getAttribute('alt').length,
    ).toBeGreaterThan(15);
    projects[index].tech.forEach((tech) =>
      expect(within(card).getByText(tech)).toBeVisible(),
    );
    expect(
      within(card).getByRole('link', { name: /GitHub repository/ }),
    ).toHaveAttribute(
      'href',
      expect.stringMatching(/^https:\/\/github.com\/rosieguillen\//),
    );
  });
});
test('project details can be opened directly', () => {
  renderPage('/work/assignment12');
  expect(
    screen.getByRole('heading', {
      level: 1,
      name: 'Assignment 12: Component Library',
    }),
  ).toBeVisible();
  expect(
    screen.getByRole('link', { name: 'View source on GitHub' }),
  ).toHaveAttribute(
    'href',
    'https://github.com/rosieguillen/guillen_rosie_coding_assignment12',
  );
});
test('component demo responds to clicks and native disabled state', () => {
  renderPage('/components');
  const button = screen.getByRole('button', { name: 'Try a component' });
  fireEvent.click(button);
  expect(screen.getByRole('status')).toHaveTextContent(
    'The reusable Button component is working.',
  );
  fireEvent.click(screen.getByRole('radio', { name: 'Disabled' }));
  expect(button).toBeDisabled();
  fireEvent.click(screen.getByRole('radio', { name: 'Enabled' }));
  expect(button).toBeEnabled();
});
test('unknown paths offer a route home', () => {
  renderPage('/missing');
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  expect(
    screen.getByRole('link', { name: 'return to the home page' }),
  ).toHaveAttribute('href', '/');
});
