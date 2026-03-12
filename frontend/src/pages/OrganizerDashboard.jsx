import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import './Dashboard.css';

const OrganizerDashboard = () => {
  const { user } = useContext(AuthContext);
  const [temples, setTemples] = useState([]);
  const [bookings, setBookings] = useState([]);
  
  // New Slot Form State
  const [newSlot, setNewSlot] = useState({ date: '', startTime: '', endTime: '', totalCapacity: 100 });
  const [selectedTempleId, setSelectedTempleId] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      if (user?.role === 'organizer') {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        // Ideally we'd have a specific route for organizer's temples, but filtering client side for now.
        const allTemplesRes = await axios.get('/api/temples');
        const myTemples = allTemplesRes.data.filter(t => t.organizer?._id === user._id || t.organizer === user._id);
        setTemples(myTemples);
        if(myTemples.length > 0) setSelectedTempleId(myTemples[0]._id);

        const bookingsRes = await axios.get('/api/bookings', config);
        setBookings(bookingsRes.data);
      }
    };
    fetchData();
  }, [user]);

  const handleCreateSlot = async (e) => {
    e.preventDefault();
    if(!selectedTempleId) return alert('No temple selected');
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post(`/api/temples/${selectedTempleId}/slots`, newSlot, config);
      alert('Slot created successfully!');
      setNewSlot({ date: '', startTime: '', endTime: '', totalCapacity: 100 });
    } catch (error) {
      alert(error.response?.data?.message || 'Error creating slot');
    }
  };

  if (user?.role !== 'organizer') return <div className="text-center mt-2">Access Denied</div>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header glass">
        <h2>Organizer Dashboard</h2>
        <p>Manage your temples, slots, and bookings.</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card glass">
          <h3>Create Darshan Slot</h3>
          {temples.length === 0 ? (
            <p className="text-muted">You do not manage any temples yet.</p>
          ) : (
            <form onSubmit={handleCreateSlot}>
              <div className="form-group">
                <label>Select Temple</label>
                <select value={selectedTempleId} onChange={(e) => setSelectedTempleId(e.target.value)}>
                  {temples.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Date</label>
                <input type="date" value={newSlot.date} onChange={(e) => setNewSlot({...newSlot, date: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Start Time (e.g., 08:00 AM)</label>
                <input type="text" value={newSlot.startTime} onChange={(e) => setNewSlot({...newSlot, startTime: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>End Time (e.g., 10:00 AM)</label>
                <input type="text" value={newSlot.endTime} onChange={(e) => setNewSlot({...newSlot, endTime: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Total Capacity</label>
                <input type="number" min="1" value={newSlot.totalCapacity} onChange={(e) => setNewSlot({...newSlot, totalCapacity: parseInt(e.target.value)})} required />
              </div>
              <button type="submit" className="btn btn-full">Add Slot</button>
            </form>
          )}
        </div>

        <div className="dashboard-card glass">
          <h3>Recent Bookings</h3>
          <div className="bookings-list">
            {bookings.length === 0 ? (
              <p className="text-muted">No bookings found for your temples.</p>
            ) : (
              bookings.slice(0, 10).map(b => (
                <div key={b._id} className="admin-booking-item">
                  <div>
                    <strong>{b.bookingId}</strong> - {b.temple?.name}
                    <div style={{fontSize: '0.8rem', color: '#666'}}>{b.user?.name} - {b.numberOfDevotees} devotees</div>
                  </div>
                  <span className={`status ${b.status.toLowerCase()}`}>{b.status}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizerDashboard;