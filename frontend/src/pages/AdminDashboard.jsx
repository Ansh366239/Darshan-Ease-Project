
import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import './Dashboard.css';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [temples, setTemples] = useState([]);
  const [newTemple, setNewTemple] = useState({ name: '', location: '', description: '', amenities: '' });

  useEffect(() => {
    const fetchData = async () => {
      if (user?.role === 'admin') {
        const templesRes = await axios.get('/api/temples');
        setTemples(templesRes.data);
      }
    };
    fetchData();
  }, [user]);

  const handleCreateTemple = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const amenitiesArr = newTemple.amenities.split(',').map(s => s.trim());
      
      const { data } = await axios.post('/api/temples', {
        ...newTemple,
        amenities: amenitiesArr
      }, config);
      
      setTemples([...temples, data]);
      setNewTemple({ name: '', location: '', description: '', amenities: '' });
      alert('Temple added!');
    } catch (error) {
      alert(error.response?.data?.message || 'Error creating temple');
    }
  };

  if (user?.role !== 'admin') return <div className="text-center mt-2">Access Denied</div>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header glass">
        <h2>Admin Powerhouse</h2>
        <p>System-wide management of DarshanEase.</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card glass">
          <h3>Register New Temple</h3>
          <form onSubmit={handleCreateTemple}>
            <div className="form-group">
              <label>Temple Name</label>
              <input type="text" value={newTemple.name} onChange={e => setNewTemple({...newTemple, name: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input type="text" value={newTemple.location} onChange={e => setNewTemple({...newTemple, location: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea value={newTemple.description} onChange={e => setNewTemple({...newTemple, description: e.target.value})} required rows="3"></textarea>
            </div>
            <div className="form-group">
              <label>Amenities (comma separated)</label>
              <input type="text" value={newTemple.amenities} onChange={e => setNewTemple({...newTemple, amenities: e.target.value})} placeholder="Parking, Wheelchair..." />
            </div>
            {/* Note: In a full app, an admin would select which Organizer ID is assigned. Right now, it assigns to the creating admin. */}
            <button type="submit" className="btn btn-full">Create Temple</button>
          </form>
        </div>

        <div className="dashboard-card glass">
          <h3>Registered Temples</h3>
          <div className="bookings-list">
            {temples.map(t => (
              <div key={t._id} className="admin-booking-item">
                <div>
                  <strong>{t.name}</strong>
                  <div style={{fontSize: '0.8rem', color: '#666'}}>📍 {t.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
