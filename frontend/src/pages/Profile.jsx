
import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import './Profile.css';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      if (user) {
        try {
          const config = {
            headers: { Authorization: `Bearer ${user.token}` }
          };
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

  if (!user) return <div className="text-center mt-2">Please login to view profile.</div>;

  return (
    <div className="profile-container">
      <div className="profile-header glass">
        <div className="profile-info">
          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <span className="badge">{user.role}</span>
        </div>
      </div>

      <div className="bookings-section">
        <h3>My Bookings</h3>
        {loading ? (
          <p>Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <p className="no-bookings glass">You have no upcoming darshan bookings.</p>
        ) : (
          <div className="bookings-grid">
            {bookings.map((booking) => (
              <div key={booking._id} className="booking-card glass">
                <div className="booking-header">
                  <h4>{booking.temple?.name || 'Unknown Temple'}</h4>
                  <span className={`status ${booking.status.toLowerCase()}`}>{booking.status}</span>
                </div>
                <div className="booking-details">
                  <p><strong>Date:</strong> {new Date(booking.slot?.date).toLocaleDateString()}</p>
                  <p><strong>Time:</strong> {booking.slot?.startTime} - {booking.slot?.endTime}</p>
                  <p><strong>Devotees:</strong> {booking.numberOfDevotees}</p>
                  <p><strong>Booking ID:</strong> {booking.bookingId}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
