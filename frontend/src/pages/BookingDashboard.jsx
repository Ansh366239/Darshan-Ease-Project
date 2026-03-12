import { useState, useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import TempleImage from '../components/TempleImage';
import './BookingDashboard.css';

const BookingDashboard = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, confirmed, cancelled

  useEffect(() => {
    const fetchBookings = async () => {
      if (user) {
        try {
          const config = { headers: { Authorization: `Bearer ${user.token}` } };
          const { data } = await axios.get('/api/bookings/mybookings', config);
          setBookings(data);
        } catch (error) {
          console.error(error);
        }
      }
      setLoading(false);
    };
    fetchBookings();
  }, [user]);

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this darshan booking?')) {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        await axios.put(`/api/bookings/${bookingId}/cancel`, {}, config);
        
        // Update local state to reflect cancellation
        setBookings(bookings.map(b => 
          b._id === bookingId ? { ...b, status: 'Cancelled' } : b
        ));
      } catch (error) {
        console.error('Error cancelling booking:', error);
        alert(error.response?.data?.message || 'Failed to cancel booking');
      }
    }
  };

  if (!user) return <div className="text-center mt-2">Please <Link to="/login">login</Link> to view your bookings.</div>;

  const filteredBookings = filter === 'all'
    ? bookings
    : bookings.filter(b => b.status.toLowerCase() === filter);

  const stats = {
    total: bookings.length,
    confirmed: bookings.filter(b => b.status === 'Confirmed').length,
    cancelled: bookings.filter(b => b.status === 'Cancelled').length,
    totalDevotees: bookings.reduce((sum, b) => sum + b.numberOfDevotees, 0),
  };

  return (
    <div className="booking-dashboard">
      <div className="bd-header">
        <h2>My Darshan Bookings</h2>
        <p>Track and manage all your temple visit bookings</p>
      </div>

      {/* Stat Cards */}
      <div className="stats-row">
        <div className="stat-card glass">
          <div className="stat-number">{stats.total}</div>
          <div className="stat-label">Total Bookings</div>
        </div>
        <div className="stat-card glass stat-confirmed">
          <div className="stat-number">{stats.confirmed}</div>
          <div className="stat-label">Confirmed</div>
        </div>
        <div className="stat-card glass stat-cancelled">
          <div className="stat-number">{stats.cancelled}</div>
          <div className="stat-label">Cancelled</div>
        </div>
        <div className="stat-card glass stat-devotees">
          <div className="stat-number">{stats.totalDevotees}</div>
          <div className="stat-label">Total Devotees</div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        {['all', 'confirmed', 'cancelled'].map(f => (
          <button
            key={f}
            className={`filter-tab ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {loading ? (
        <div className="text-center mt-2"><div className="loader"></div> Loading bookings...</div>
      ) : filteredBookings.length === 0 ? (
        <div className="empty-state glass">
          <div className="empty-icon">📋</div>
          <h3>No bookings found</h3>
          <p>{filter === 'all' ? "You haven't made any darshan bookings yet." : `No ${filter} bookings.`}</p>
          <Link to="/temples" className="btn">Browse Temples</Link>
        </div>
      ) : (
        <div className="bd-bookings-grid">
          {filteredBookings.map((booking) => (
            <div key={booking._id} className="bd-booking-card glass">
              <div className="bd-card-image">
                <TempleImage templeName={booking.temple?.name} className="bd-temple-img" />
                <span className={`bd-status ${booking.status.toLowerCase()}`}>{booking.status}</span>
              </div>
              <div className="bd-card-body">
                <h3>{booking.temple?.name || 'Unknown Temple'}</h3>
                <div className="bd-detail-row">
                  <span className="bd-label">📅 Date</span>
                  <span className="bd-value">{new Date(booking.slot?.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <div className="bd-detail-row">
                  <span className="bd-label">⏰ Time</span>
                  <span className="bd-value">{booking.slot?.startTime} - {booking.slot?.endTime}</span>
                </div>
                <div className="bd-detail-row">
                  <span className="bd-label">👥 Devotees</span>
                  <span className="bd-value">{booking.numberOfDevotees}</span>
                </div>
                <div className="bd-booking-id">
                  Booking ID: <strong>{booking.bookingId}</strong>
                </div>
                {booking.status === 'Confirmed' && (
                  <button 
                    className="btn btn-outline" 
                    style={{ width: '100%', marginTop: '1rem', borderColor: '#ef4444', color: '#ef4444' }}
                    onClick={() => handleCancelBooking(booking._id)}
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookingDashboard;