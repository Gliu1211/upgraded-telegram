import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('renders the language flashcard deck details', () => {
  render(<App />);

  expect(screen.getByText(/Spanish Travel Phrases/i)).toBeInTheDocument();
  expect(screen.getByText(/10 cards/i)).toBeInTheDocument();
  expect(screen.getByText(/Card 1 of 10/i)).toBeInTheDocument();
  expect(screen.getByText(/Hello/i)).toBeInTheDocument();
});

test('flips the visible card to show its answer', () => {
  render(<App />);

  userEvent.click(screen.getByRole('button', { name: /flip flashcard/i }));

  expect(screen.getByText(/Hola/i)).toBeInTheDocument();
  expect(screen.queryByText(/^Hello$/i)).not.toBeInTheDocument();
});

test('shows feedback for correct and incorrect guesses', () => {
  render(<App />);

  userEvent.type(screen.getByLabelText(/type the spanish translation/i), 'adios');
  userEvent.click(screen.getByRole('button', { name: /submit/i }));

  expect(screen.getByText(/not quite/i)).toBeInTheDocument();

  userEvent.clear(screen.getByLabelText(/type the spanish translation/i));
  userEvent.type(screen.getByLabelText(/type the spanish translation/i), 'Hola');
  userEvent.click(screen.getByRole('button', { name: /submit/i }));

  expect(screen.getByText(/correct/i)).toBeInTheDocument();
});

test('moves through cards in order and disables navigation at the ends', () => {
  render(<App />);

  const previousButton = screen.getByRole('button', { name: /previous/i });
  const nextButton = screen.getByRole('button', { name: /^next$/i });

  expect(previousButton).toBeDisabled();
  expect(nextButton).not.toBeDisabled();

  userEvent.click(nextButton);

  expect(screen.getByText(/Good morning/i)).toBeInTheDocument();
  expect(screen.getByText(/Card 2 of 10/i)).toBeInTheDocument();
  expect(previousButton).not.toBeDisabled();

  userEvent.click(previousButton);

  expect(screen.getByText(/Hello/i)).toBeInTheDocument();
  expect(previousButton).toBeDisabled();
});
