import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

const searchResponse = {
  objectIDs: [11, 22, 33],
};

const artworkResponse = {
  objectID: 22,
  title: 'Evening Landscape',
  primaryImageSmall: 'https://example.com/evening.jpg',
  objectDate: '1888',
  country: 'United States',
  artistDisplayName: 'Jordan Rivera',
  culture: 'American',
  department: 'Paintings',
  medium: 'Oil on canvas',
  objectURL: 'https://example.com/museum-record',
};

beforeEach(() => {
  jest.spyOn(Math, 'random').mockReturnValue(0.5);
  global.fetch = jest
    .fn()
    .mockResolvedValueOnce({
      ok: true,
      json: async () => searchResponse,
    })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => artworkResponse,
    });
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('fetches and displays one random artwork with consistent attributes', async () => {
  render(<App />);

  userEvent.click(screen.getByRole('button', { name: /discover/i }));

  expect(await screen.findByText(/Evening Landscape/i)).toBeInTheDocument();
  expect(screen.getByRole('img', { name: /Evening Landscape/i })).toHaveAttribute(
    'src',
    artworkResponse.primaryImageSmall
  );
  expect(screen.getByRole('button', { name: /Artist Jordan Rivera/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Culture American/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Department Paintings/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Medium Oil on canvas/i })).toBeInTheDocument();
});

test('adds and removes clicked attributes from the ban list', async () => {
  render(<App />);

  userEvent.click(screen.getByRole('button', { name: /discover/i }));

  const artistAttribute = await screen.findByRole('button', {
    name: /Artist Jordan Rivera/i,
  });
  userEvent.click(artistAttribute);

  expect(screen.getAllByRole('button', { name: /Artist Jordan Rivera/i })).toHaveLength(2);

  const bannedArtist = screen.getAllByRole('button', { name: /Artist Jordan Rivera/i })[1];
  userEvent.click(bannedArtist);

  expect(screen.getAllByRole('button', { name: /Artist Jordan Rivera/i })).toHaveLength(1);
});
