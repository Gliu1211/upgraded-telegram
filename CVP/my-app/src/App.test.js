import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('renders the language flashcard deck details', () => {
  render(<App />);

  expect(screen.getByText(/Spanish Travel Phrases/i)).toBeInTheDocument();
  expect(screen.getByText(/10 cards/i)).toBeInTheDocument();
  expect(screen.getByText(/Hello/i)).toBeInTheDocument();
});

test('flips the visible card to show its answer', () => {
  render(<App />);

  userEvent.click(screen.getByRole('button', { name: /flip flashcard/i }));

  expect(screen.getByText(/Hola/i)).toBeInTheDocument();
  expect(screen.queryByText(/^Hello$/i)).not.toBeInTheDocument();
});
