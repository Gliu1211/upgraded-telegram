import { useEffect, useMemo, useState } from 'react';
import './App.css';

const API_URL = 'https://api.openbrewerydb.org/v1/breweries?per_page=50&by_country=united_states';

const formatType = (type) => {
  if (!type) {
    return 'Unknown';
  }

  return type
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const getWebsiteHost = (url) => {
  if (!url) {
    return 'No website listed';
  }

  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return url;
  }
};

const normalizeBrewery = (brewery) => ({
  id: brewery.id,
  name: brewery.name,
  type: (brewery.brewery_type || 'unknown').toLowerCase(),
  city: brewery.city || 'Unknown city',
  state: brewery.state || brewery.state_province || 'Unknown state',
  street: brewery.street || 'Street address not listed',
  phone: brewery.phone || '',
  website: brewery.website_url || '',
});

function App() {
  const [breweries, setBreweries] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBreweries = async () => {
      setIsLoading(true);
      setError('');

      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error('Brewery data could not be loaded.');
        }

        const data = await response.json();
        setBreweries(data.map(normalizeBrewery));
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBreweries();
  }, []);

  const breweryTypes = useMemo(() => {
    const types = new Set(breweries.map((brewery) => brewery.type));
    return [...types].sort();
  }, [breweries]);

  const filteredBreweries = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    return breweries.filter((brewery) => {
      const matchesSearch =
        brewery.name.toLowerCase().includes(normalizedSearch) ||
        brewery.city.toLowerCase().includes(normalizedSearch) ||
        brewery.state.toLowerCase().includes(normalizedSearch);
      const matchesType = typeFilter === 'all' || brewery.type === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [breweries, searchQuery, typeFilter]);

  const stats = useMemo(() => {
    const stateCount = new Set(breweries.map((brewery) => brewery.state)).size;
    const websiteCount = breweries.filter((brewery) => brewery.website).length;
    const microCount = breweries.filter((brewery) => brewery.type === 'micro').length;

    return [
      { label: 'Breweries Loaded', value: breweries.length },
      { label: 'States Represented', value: stateCount },
      { label: 'Micro Breweries', value: microCount },
      { label: 'With Websites', value: websiteCount },
    ];
  }, [breweries]);

  return (
    <main className="App">
      <section className="dashboard-shell">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">Open Brewery DB</p>
            <h1>American Brewery Pulse</h1>
            <p className="description">
              A snapshot of breweries across the United States, showing how taprooms, micros,
              regionally distributed breweries, and planning-stage businesses appear in public data.
            </p>
          </div>
        </header>

        <section className="stats-grid" aria-label="Brewery summary statistics">
          {stats.map((stat) => (
            <article className="stat-card" key={stat.label}>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </article>
          ))}
        </section>

        <section className="controls" aria-label="Search and filter controls">
          <label className="control-field" htmlFor="brewery-search">
            <span>Search by name or place</span>
            <input
              id="brewery-search"
              type="search"
              placeholder="Try Denver, ale, or Ohio"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </label>

          <label className="control-field" htmlFor="type-filter">
            <span>Filter by brewery type</span>
            <select
              id="type-filter"
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
            >
              <option value="all">All types</option>
              {breweryTypes.map((type) => (
                <option key={type} value={type}>
                  {formatType(type)}
                </option>
              ))}
            </select>
          </label>
        </section>

        {error && <p className="status-message error">{error}</p>}
        {isLoading && <p className="status-message">Loading brewery data...</p>}

        {!isLoading && !error && (
          <section className="table-panel" aria-label="Filtered brewery list">
            <div className="list-summary">
              <p>
                Showing <strong>{filteredBreweries.length}</strong> of{' '}
                <strong>{breweries.length}</strong> breweries
              </p>
            </div>

            <div className="brewery-list">
              <div className="brewery-row header-row">
                <span>Brewery</span>
                <span>Type</span>
                <span>Location</span>
                <span>Website</span>
              </div>

              {filteredBreweries.map((brewery) => (
                <article className="brewery-row" key={brewery.id}>
                  <div>
                    <strong>{brewery.name}</strong>
                    <span>{brewery.street}</span>
                  </div>
                  <span className="type-pill">{formatType(brewery.type)}</span>
                  <span>
                    {brewery.city}, {brewery.state}
                  </span>
                  {brewery.website ? (
                    <a href={brewery.website} target="_blank" rel="noreferrer">
                      {getWebsiteHost(brewery.website)}
                    </a>
                  ) : (
                    <span className="muted">No website listed</span>
                  )}
                </article>
              ))}
            </div>

            {filteredBreweries.length === 0 && (
              <p className="status-message">No breweries match the current search and filter.</p>
            )}
          </section>
        )}
      </section>
    </main>
  );
}

export default App;
