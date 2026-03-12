import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import './TempleDetails.css';

const TempleDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [temple, setTemple] = useState(null);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [numDevotees, setNumDevotees] = useState(1);
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(null);

  useEffect(() => {
    const fetchTempleAndSlots = async () => {
      try {
        const [templeRes, slotsRes] = await Promise.all([
          axios.get(`/api/temples/${id}`),
          axios.get(`/api/temples/${id}/slots`)
        ]);
        setTemple(templeRes.data);
        setSlots(slotsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
      setLoading(false);
    };

    fetchTempleAndSlots();
  }, [id]);

  const handleBooking = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (!selectedSlot) {
      setBookingError('Please select a darshan slot');
      return;
    }

    try {
      setBookingError('');
      const config = {
        headers: { Authorization: `Bearer ${user.token}` }
      };
      
      const { data } = await axios.post('/api/bookings', {
        templeId: id,
        slotId: selectedSlot._id,
        numberOfDevotees: numDevotees
      }, config);

      setBookingSuccess(data);
      // Automatically redirect to confirmation shortly
      setTimeout(() => {
        navigate('/profile');
      }, 3000);
      
      // Update local slots to reflect deduction
      setSlots(slots.map(s => s._id === selectedSlot._id 
        ? { ...s, availableSeats: s.availableSeats - numDevotees } 
        : s
      ));
      
    } catch (error) {
      setBookingError(error.response?.data?.message || 'Error occurred during booking');
    }
  };

  if (loading) return <div className="text-center mt-2">Loading...</div>;
  if (!temple) return <div className="text-center mt-2">Temple not found</div>;

  return (
    <div className="temple-details-container">
      <div className="temple-hero glass">
        <div className="temple-hero-info">
          <h2>{temple.name}</h2>
          <p className="location">📍 {temple.location}</p>
          <p className="description">{temple.description}</p>
          
          <div className="amenities-list">
            {temple.amenities?.map((amenity, i) => (
              <span key={i} className="amenity-badge">{amenity}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="booking-section glass">
        <h3>Available Darshan Slots</h3>
        
        {bookingSuccess && (
          <div className="success-message">
            Booking Confirmed! Your Booking ID is: <strong>{bookingSuccess.bookingId}</strong>
            <p>Redirecting to your profile...</p>
          </div>
        )}
        
        {bookingError && <div className="error-message">{bookingError}</div>}

        <div className="slots-grid">
          {slots.length === 0 ? (
            <p>No slots available right now.</p>
          ) : (
            slots.map((slot) => (
              <div 
                key={slot._id} 
                className={`slot-card ${selectedSlot?._id === slot._id ? 'selected' : ''} ${slot.availableSeats === 0 ? 'full' : ''}`}
                onClick={() => slot.availableSeats > 0 && setSelectedSlot(slot)}
              >
                <div className="slot-date">{new Date(slot.date).toLocaleDateString()}</div>
                <div className="slot-time">{slot.startTime} - {slot.endTime}</div>
                <div className="slot-seats">
                  Available: <span>{slot.availableSeats}/{slot.totalCapacity}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {selectedSlot && !bookingSuccess && (
          <div className="booking-action">
            <div className="form-group">
              <label>Number of Devotees:</label>
              <input 
                type="number" 
                min="1" 
                max={selectedSlot.availableSeats}
                value={numDevotees} 
                onChange={(e) => setNumDevotees(parseInt(e.target.value))}
              />
            </div>
            <button className="btn btn-full" onClick={handleBooking}>
              Confirm Booking
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TempleDetails;