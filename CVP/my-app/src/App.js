import { useState } from 'react';
import './App.css';

const SEARCH_URL = 'https://collectionapi.metmuseum.org/public/collection/v1/search';
const OBJECT_URL = 'https://collectionapi.metmuseum.org/public/collection/v1/objects';
const MAX_ATTEMPTS = 12;

const getDisplayValue = (value, fallback = 'Unknown') => {
  return value && String(value).trim() ? String(value).trim() : fallback;
};

const createBanKey = (label, value) => `${label}:${value.toLowerCase()}`;

const getAttributes = (artwork) => [
  {
    label: 'Artist',
    value: getDisplayValue(artwork.artistDisplayName, 'Unknown artist'),
  },
  {
    label: 'Culture',
    value: getDisplayValue(artwork.culture, 'Culture not listed'),
  },
  {
    label: 'Department',
    value: getDisplayValue(artwork.department),
  },
  {
    label: 'Medium',
    value: getDisplayValue(artwork.medium),
  },
];

const isBannedArtwork = (artwork, banList) => {
  const bannedKeys = new Set(banList.map((item) => item.key));

  return getAttributes(artwork).some((attribute) =>
    bannedKeys.has(createBanKey(attribute.label, attribute.value))
  );
};

const normalizeArtwork = (artwork) => ({
  id: artwork.objectID,
  title: getDisplayValue(artwork.title, 'Untitled'),
  image: artwork.primaryImageSmall || artwork.primaryImage,
  date: getDisplayValue(artwork.objectDate || artwork.period, 'Date unknown'),
  place: getDisplayValue(artwork.country || artwork.region, 'Origin not listed'),
  objectUrl: artwork.objectURL,
  attributes: getAttributes(artwork),
});

function App() {
  const [artwork, setArtwork] = useState(null);
  const [banList, setBanList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const toggleBan = (attribute) => {
    const key = createBanKey(attribute.label, attribute.value);
    const existingItem = banList.find((item) => item.key === key);

    if (existingItem) {
      setBanList(banList.filter((item) => item.key !== key));
      return;
    }

    setBanList([...banList, { ...attribute, key }]);
  };

  const discoverArtwork = async () => {
    setIsLoading(true);
    setError('');

    try {
      const searchParams = new URLSearchParams({
        hasImages: 'true',
        q: 'art',
      });
      const searchResponse = await fetch(`${SEARCH_URL}?${searchParams.toString()}`);

      if (!searchResponse.ok) {
        throw new Error('The museum search request failed.');
      }

      const searchData = await searchResponse.json();
      const objectIds = searchData.objectIDs || [];

      if (objectIds.length === 0) {
        throw new Error('No image results were returned.');
      }

      for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
        const randomIndex = Math.floor(Math.random() * objectIds.length);
        const objectResponse = await fetch(`${OBJECT_URL}/${objectIds[randomIndex]}`);

        if (!objectResponse.ok) {
          continue;
        }

        const objectData = await objectResponse.json();

        if (!objectData.primaryImageSmall || isBannedArtwork(objectData, banList)) {
          continue;
        }

        setArtwork(normalizeArtwork(objectData));
        return;
      }

      throw new Error('No unbanned artwork appeared. Remove a ban and try again.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="App">
      <section className="intro">
        <p className="eyebrow">Museum stumble</p>
        <h1>Discover a Work of Art</h1>
        <p className="description">
          Click through random pieces from The Met collection. Select any detail
          you want to avoid seeing again, then keep exploring.
        </p>
        <button className="discover-button" type="button" onClick={discoverArtwork} disabled={isLoading}>
          {isLoading ? 'Discovering...' : 'Discover'}
        </button>
      </section>

      <section className="discovery-layout" aria-label="Artwork discovery results">
        <article className="artwork-panel">
          {artwork ? (
            <>
              <img className="artwork-image" src={artwork.image} alt={artwork.title} />
              <div className="artwork-details">
                <p className="eyebrow">Current find</p>
                <h2>{artwork.title}</h2>
                <p>
                  {artwork.date} | {artwork.place}
                </p>
                <div className="attribute-grid" aria-label="Clickable artwork attributes">
                  {artwork.attributes.map((attribute) => (
                    <button
                      className="attribute-button"
                      key={`${attribute.label}-${attribute.value}`}
                      type="button"
                      onClick={() => toggleBan(attribute)}
                    >
                      <span>{attribute.label}</span>
                      {attribute.value}
                    </button>
                  ))}
                </div>
                {artwork.objectUrl && (
                  <a href={artwork.objectUrl} target="_blank" rel="noreferrer">
                    View museum record
                  </a>
                )}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <p className="eyebrow">Ready when you are</p>
              <h2>Start with a random artwork.</h2>
            </div>
          )}
        </article>

        <aside className="ban-panel" aria-label="Ban list">
          <div>
            <p className="eyebrow">Ban list</p>
            <h2>Filtered Details</h2>
          </div>
          {banList.length > 0 ? (
            <div className="ban-list">
              {banList.map((item) => (
                <button className="ban-chip" key={item.key} type="button" onClick={() => toggleBan(item)}>
                  <span>{item.label}</span>
                  {item.value}
                </button>
              ))}
            </div>
          ) : (
            <p className="muted">Click an artwork detail to keep it out of future discoveries.</p>
          )}
        </aside>
      </section>

      {error && <p className="error-message">{error}</p>}
    </main>
  );
}

export default App;
