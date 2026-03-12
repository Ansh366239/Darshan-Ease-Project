import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { searchWikipedia, getWikiPagesSummaries } from '../services/wikipediaService';
import TempleImage from '../components/TempleImage';
import './TempleList.css';

const TempleList = () => {
  const [temples, setTemples] = useState([]);
  const [wikiResults, setWikiResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchingWiki, setSearchingWiki] = useState(false);

  useEffect(() => {
    const fetchTemples = async () => {
      try {
        const { data } = await axios.get('/api/temples');
        setTemples(data);
      } catch (error) {
        console.error('Error fetching temples:', error);
      }
      setLoading(false);
    };

    fetchTemples();
  }, []);

  // Wikipedia search when user types
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (searchTerm.trim().length > 2) {
        setSearchingWiki(true);
        try {
          const searchResults = await searchWikipedia(searchTerm);
          const titles = searchResults.map(r => r.title);
          const summaries = await getWikiPagesSummaries(titles);
          setWikiResults(summaries);
        } catch (error) {
          console.error('Wikipedia search error:', error);
        }
        setSearchingWiki(false);
      } else {
        setWikiResults([]);
      }
    }, 500); // Debounce 500ms

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredTemples = temples.filter(
    (temple) =>
      temple.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      temple.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="temple-list-container">
      <div className="temple-header text-center">
        <h2>Sacred Destinations</h2>
        <p>Explore temples and book your darshan</p>
        
        <div className="search-bar glass">
          <input
            type="text"
            placeholder="Search by temple name or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center mt-2">Loading temples...</div>
      ) : (
        <>
          {/* Local DB temples */}
          {filteredTemples.length > 0 && (
            <>
              <h3 className="section-label">🕉️ Available for Booking</h3>
              <div className="temple-grid">
                {filteredTemples.map((temple) => (
                  <div key={temple._id} className="temple-card glass">
                    <TempleImage templeName={temple.name} className="temple-wiki-img" />
                    <div className="temple-card-content">
                      <h3>{temple.name}</h3>
                      <p className="temple-location">📍 {temple.location}</p>
                      <p className="temple-desc">{temple.description.substring(0, 100)}...</p>
                      <div className="temple-amenities">
                        {temple.amenities?.slice(0, 3).map((amenity, index) => (
                          <span key={index} className="amenity-tag">{amenity}</span>
                        ))}
                      </div>
                      <Link to={`/temples/${temple._id}`} className="btn btn-full">
                        View Details & Book
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {filteredTemples.length === 0 && !searchTerm && (
            <div className="text-center mt-2">No temples found. Try searching to discover temples via Wikipedia!</div>
          )}

          {/* Wikipedia Results */}
          {searchTerm.trim().length > 2 && (
            <>
              {searchingWiki && <div className="text-center mt-2"><div className="loader"></div>Searching Wikipedia...</div>}
              {!searchingWiki && wikiResults.length > 0 && (
                <>
                  <h3 className="section-label">📖 Discover from Wikipedia</h3>
                  <div className="temple-grid">
                    {wikiResults.map((page) => (
                      <div key={page.pageid} className="temple-card glass wiki-result-card">
                        {page.thumbnail ? (
                          <img src={page.thumbnail.source} alt={page.title} className="wiki-temple-img" />
                        ) : (
                          <div className="temple-image-placeholder">
                            <span className="temple-icon">📖</span>
                          </div>
                        )}
                        <div className="temple-card-content">
                          <h3>{page.title}</h3>
                          <p className="temple-desc">
                            {page.extract ? page.extract.substring(0, 120) + '...' : 'No description available.'}
                          </p>
                          <a
                            href={page.fullurl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline btn-full"
                          >
                            Read on Wikipedia ↗
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
};

export default TempleList;2