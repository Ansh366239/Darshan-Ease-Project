import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import TempleList from './pages/TempleList';
import TempleDetails from './pages/TempleDetails';
import OrganizerDashboard from './pages/OrganizerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ExploreTemples from './pages/ExploreTemples';
import BookingDashboard from './pages/BookingDashboard';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/bookings" element={<BookingDashboard />} />
              <Route path="/temples" element={<TempleList />} />
              <Route path="/temples/:id" element={<TempleDetails />} />
              <Route path="/explore" element={<ExploreTemples />} />
              {/* Dashboards */}
              <Route path="/organizer/dashboard" element={<OrganizerDashboard />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;