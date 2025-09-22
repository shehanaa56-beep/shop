import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

// Mock data for hierarchy
const states = ['Kerala', 'Tamil Nadu'];
const districts = {
  Kerala: ['Ernakulam', 'Thrissur'],
  'Tamil Nadu': ['Chennai', 'Coimbatore']
};
const assemblies = {
  Ernakulam: ['Assembly1', 'Assembly2'],
  Thrissur: ['Assembly3', 'Assembly4'],
  Chennai: ['Assembly5', 'Assembly6'],
  Coimbatore: ['Assembly7', 'Assembly8']
};
const panchayaths = {
  Assembly1: ['Panchayath1', 'Panchayath2'],
  Assembly2: ['Panchayath3', 'Panchayath4'],
  Assembly3: ['Panchayath5', 'Panchayath6'],
  Assembly4: ['Panchayath7', 'Panchayath8'],
  Assembly5: ['Panchayath9', 'Panchayath10'],
  Assembly6: ['Panchayath11', 'Panchayath12'],
  Assembly7: ['Panchayath13', 'Panchayath14'],
  Assembly8: ['Panchayath15', 'Panchayath16']
};
const wards = {
  Panchayath1: ['Ward1', 'Ward2'],
  Panchayath2: ['Ward3', 'Ward4'],
  // Add more as needed
};

const Registration = () => {
  const [name, setName] = useState('');
  const [location, setLocation] = useState({ state: '', district: '', assembly: '', panchayath: '', ward: '' });
  const { registerUser } = useContext(AppContext);
  const [message, setMessage] = useState('');

  const handleChange = (field, value) => {
    setLocation({ ...location, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = registerUser({ id: Date.now(), name, role: 'user', location });
    if (result.success) {
      setMessage('Registration successful!');
      setName('');
      setLocation({ state: '', district: '', assembly: '', panchayath: '', ward: '' });
    } else {
      setMessage(result.message);
    }
  };

  return (
    <div className="registration">
      <h2>User Registration</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>State:</label>
          <select value={location.state} onChange={(e) => handleChange('state', e.target.value)} required>
            <option value="">Select State</option>
            {states.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>District:</label>
          <select value={location.district} onChange={(e) => handleChange('district', e.target.value)} required disabled={!location.state}>
            <option value="">Select District</option>
            {location.state && districts[location.state].map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Assembly:</label>
          <select value={location.assembly} onChange={(e) => handleChange('assembly', e.target.value)} required disabled={!location.district}>
            <option value="">Select Assembly</option>
            {location.district && assemblies[location.district].map(a => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Panchayath:</label>
          <select value={location.panchayath} onChange={(e) => handleChange('panchayath', e.target.value)} required disabled={!location.assembly}>
            <option value="">Select Panchayath</option>
            {location.assembly && panchayaths[location.assembly].map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Ward:</label>
          <select value={location.ward} onChange={(e) => handleChange('ward', e.target.value)} required disabled={!location.panchayath}>
            <option value="">Select Ward</option>
            {location.panchayath && wards[location.panchayath].map(w => <option key={w} value={w}>{w}</option>)}
          </select>
        </div>
        <button type="submit">Register</button>
      </form>
      {message && (
        <div className={`message ${message.includes('successful') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}
    </div>
  );
};

export default Registration;
