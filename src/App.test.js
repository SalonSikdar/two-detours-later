import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./blogs', () => ({
  blogs: [],
  blogCategories: [],
}));

test('renders wedding page', () => {
  window.history.pushState({}, '', '/');
  render(<App />);
  expect(screen.getByRole('heading', { name: /saloni & shyamal/i })).toBeInTheDocument();
  expect(screen.getByText(/until the day/i)).toBeInTheDocument();
});

test.each(['/about', '/lore'])('renders the lore page at %s', (path) => {
  window.history.pushState({}, '', path);
  render(<App />);
  expect(screen.getByRole('heading', { name: /two people, many detours/i })).toBeInTheDocument();
});

test('renders itinerary page', () => {
  window.history.pushState({}, '', '/itinerary');
  render(<App />);
  expect(screen.getByRole('heading', { name: /a more detailed look at the wedding day/i })).toBeInTheDocument();
});

test.each(['/mystery-detour', '/archives/not-a-real-post'])(
  'renders 404 page for an unknown route: %s',
  (path) => {
    window.history.pushState({}, '', path);
    render(<App />);
    expect(screen.getByText(/this route missed the entourage/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /go home/i })).toHaveAttribute('href', '/');
  }
);
