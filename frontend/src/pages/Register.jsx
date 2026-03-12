
import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'devotee',
  });
  const [errorMsg, setErrorMsg] = useState('');
  
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await register(formData.name, formData.email, formData.password, formData.role);
      if (user.role === 'organizer') navigate('/organizer/dashboard');
      else navigate('/');
    } catch (error) {
      setErrorMsg(error);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card glass">
        <h2>Create an Account</h2>
        <p>Join DarshanEase Today</p>
        
        {errorMsg && <div className="error-message">{errorMsg}</div>}

        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={onChange}
              placeholder="Enter your full name"
              required
            />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={onChange}
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={onChange}
              placeholder="Create a password"
              required
            />
          </div>
          <div className="form-group">
            <label>I am registering as a:</label>
            <select name="role" value={formData.role} onChange={onChange}>
              <option value="devotee">Devotee (User)</option>
              <option value="organizer">Temple Organizer</option>
            </select>
          </div>
          <button type="submit" className="btn btn-full">Register</button>
        </form>
        <p className="auth-redirect">
          Already have an account? <Link to="/login">Login here.</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
