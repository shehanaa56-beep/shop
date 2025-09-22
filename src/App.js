import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Login from './components/Login';
import Registration from './components/Registration';
import ChannelPartners from './components/ChannelPartners';
import AdminPanel from './components/AdminPanel';
import Shop from './components/Shop';
import ServiceBooking from './components/ServiceBooking';
import Navigation from './components/Navigation';
import './App.css';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="App">
          <Navigation />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Registration />} />
              <Route path="/channel-partners" element={<ChannelPartners />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/services" element={<ServiceBooking />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
