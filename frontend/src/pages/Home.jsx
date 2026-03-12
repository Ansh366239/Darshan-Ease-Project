
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import TempleImage from '../components/TempleImage';
import './Home.css';

const Home = () => {
  const [featuredTemples, setFeaturedTemples] = useState([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await axios.get('/api/temples');
        setFeaturedTemples(data.slice(0, 3));
      } catch (error) {
        console.error('Error fetching featured temples:', error);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Your Spiritual Journey
            <br />
            <span>Starts Here</span>
          </h1>
          <p className="hero-subtitle">
            Seamlessly book darshan tickets to the most revered temples.
            Experience divine tranquility without the hassle of waiting in lines.
          </p>
          <div className="hero-actions">
            <Link to="/temples" className="btn btn-hero">
              Book Darshan Now
            </Link>
            <Link to="/explore" className="btn btn-outline btn-hero-outline">
              Explore via Wikipedia
            </Link>
          </div>
        </div>
        <div className="hero-images">
          <div className="decorative-circle circle-1"></div>
          <div className="decorative-circle circle-2"></div>
          <div className="glass-card home-glass-card">
            <h3>Peace & Devotion</h3>
            <p>100+ Temples Registered</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="features-section">
        <div className="feature-card glass">
          <div className="icon">🏛️</div>
          <h3>Browse Temples</h3>
          <p>Discover historical and sacred temples across the country.</p>
        </div>
        <div className="feature-card glass">
          <div className="icon">🗓️</div>
          <h3>Select Your Slot</h3>
          <p>Choose the time that works best for your spiritual visit.</p>
        </div>
        <div className="feature-card glass">
          <div className="icon">🎫</div>
          <h3>Instant E-Ticket</h3>
          <p>Receive your confirmed booking and e-ticket instantly.</p>
        </div>
      </section>

      {/* Featured Temples for Booking */}
      {featuredTemples.length > 0 && (
        <section className="featured-section">
          <h2 className="section-title">🕉️ Featured Temples</h2>
          <p className="section-subtitle">Book darshan at these popular destinations</p>
          <div className="featured-grid">
            {featuredTemples.map((temple) => (
              <div key={temple._id} className="featured-card glass">
                <TempleImage templeName={temple.name} className="featured-temple-img" />
                <h3>{temple.name}</h3>
                <p className="featured-location">📍 {temple.location}</p>
                <p className="featured-desc">{temple.description.substring(0, 90)}...</p>
                <Link to={`/temples/${temple._id}`} className="btn btn-full">
                  Book Now
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: '2rem' }}>
            <Link to="/temples" className="btn btn-outline">View All Temples →</Link>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
