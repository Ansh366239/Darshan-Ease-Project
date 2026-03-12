import { useState } from 'react';
import { searchWikipedia, getWikiPagesSummaries } from '../services/wikipediaService';
import './ExploreTemples.css';

const ExploreTemples = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Pre-loaded popular searches
  const popularSearches = [
    'Famous Hindu temples in India',
    'Tirupati Balaji Temple',
    'Kashi Vishwanath Temple',
    'Jagannath Temple Puri',
    'Meenakshi Temple Madurai',
    'Somnath Temple',
  ];

  const handleSearch = async (query) => {
    const term = query || searchTerm;
    if (!term.trim()) return;

    setLoading(true);
    setHasSearched(true);
    try {
      const searchResults = await searchWikipedia(term + ' temple');
      const titles = searchResults.map((r) => r.title);
      const summaries = await getWikiPagesSummaries(titles);
      setResults(summaries);
    } catch (error) {
      console.error('Wikipedia search error:', error);
      setResults([]);
    }
    setLoading(false);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    handleSearch();
  };

  // Strip HTML tags from Wikipedia snippets
  const stripHtml = (html) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  return (
    <div className="explore-container">
      <div className="explore-header text-center">
        <h2>🔍 Explore Temples via Wikipedia</h2>
        <p>Discover sacred temples from around the world using Wikipedia's vast knowledge base.</p>

        <form onSubmit={onSubmit} className="explore-search glass">
          <input
            type="text"
            placeholder="Search temples (e.g. 'Kedarnath Temple')..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="btn">Search</button>
        </form>

        <div className="quick-searches">
          <span className="quick-label">Popular:</span>
          {popularSearches.map((term, i) => (
            <button
              key={i}
              className="quick-chip"
              onClick={() => {
                setSearchTerm(term);
                handleSearch(term);
              }}
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="text-center mt-2">
          <div className="loader"></div>
          <p>Searching Wikipedia...</p>
        </div>
      )}

      {!loading && hasSearched && results.length === 0 && (
        <div className="text-center mt-2">No results found. Try a different search term.</div>
      )}

      {!loading && results.length > 0 && (
        <div className="wiki-results-grid">
          {results.map((page) => (
            <div key={page.pageid} className="wiki-card glass">
              {page.thumbnail ? (
                <img
                  src={page.thumbnail.source}
                  alt={page.title}
                  className="wiki-card-img"
                />
              ) : (
                <div className="wiki-card-img-placeholder">
                  <span>🕉️</span>
                </div>
              )}
              <div className="wiki-card-body">
                <h3>{page.title}</h3>
                <p className="wiki-extract">
                  {page.extract
                    ? page.extract.substring(0, 200) + '...'
                    : 'No description available.'}
                </p>
                <a
                  href={page.fullurl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline wiki-link"
                >
                  Read on Wikipedia ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {!hasSearched && (
        <div className="explore-intro text-center mt-2">
          <div className="intro-cards">
            <div className="intro-card glass">
              <div className="icon">📖</div>
              <h4>Wikipedia Powered</h4>
              <p>Access millions of articles about temples worldwide.</p>
            </div>
            <div className="intro-card glass">
              <div className="icon">🖼️</div>
              <h4>Rich Media</h4>
              <p>View images, descriptions, and history of sacred places.</p>
            </div>
            <div className="intro-card glass">
              <div className="icon">🌍</div>
              <h4>Global Coverage</h4>
              <p>Explore temples from India, Nepal, Indonesia, and beyond.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExploreTemples;