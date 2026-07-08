import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

const breweryResponse = [
  {
    id: 'able',
    name: 'Able Baker Brewing',
    brewery_type: 'Micro',
    street: '1510 S Main St',
    city: 'Las Vegas',
    state: 'Nevada',
    website_url: 'https://www.ablebakerbrewing.com',
  },
  {
    id: 'atlas',
    name: 'Atlas Brew Works',
    brewery_type: 'regional',
    street: '2052 West Virginia Ave NE',
    city: 'Washington',
    state: 'District of Columbia',
    website_url: 'https://atlasbrewworks.com',
  },
  {
    id: 'future',
    name: 'Future Pour',
    brewery_type: 'planning',
    street: '',
    city: 'Columbus',
    state: 'Ohio',
    website_url: '',
  },
];

beforeEach(() => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => breweryResponse,
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('fetches breweries and displays summary statistics', async () => {
  render(<App />);

  expect(await screen.findByText('Able Baker Brewing')).toBeInTheDocument();
  expect(screen.getByText('Breweries Loaded')).toBeInTheDocument();
  expect(screen.getByText('States Represented')).toBeInTheDocument();
  expect(screen.getByText('Micro Breweries')).toBeInTheDocument();
  expect(screen.getByText('With Websites')).toBeInTheDocument();
  expect(
    screen.getByText((content, element) => {
      return element.tagName.toLowerCase() === 'p' && element.textContent === 'Showing 3 of 3 breweries';
    })
  ).toBeInTheDocument();
});

test('filters the list by search text as the user types', async () => {
  render(<App />);

  await screen.findByText('Able Baker Brewing');
  userEvent.type(screen.getByLabelText(/search by name or place/i), 'ohio');

  expect(screen.getByText('Future Pour')).toBeInTheDocument();
  expect(screen.queryByText('Able Baker Brewing')).not.toBeInTheDocument();
  expect(screen.queryByText('Atlas Brew Works')).not.toBeInTheDocument();
});

test('filters the list by brewery type', async () => {
  render(<App />);

  await screen.findByText('Able Baker Brewing');
  userEvent.selectOptions(screen.getByLabelText(/filter by brewery type/i), 'regional');

  expect(screen.getByText('Atlas Brew Works')).toBeInTheDocument();
  expect(screen.queryByText('Able Baker Brewing')).not.toBeInTheDocument();
  expect(screen.queryByText('Future Pour')).not.toBeInTheDocument();
});
