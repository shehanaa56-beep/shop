import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const ServiceBooking = () => {
  const { services } = useContext(AppContext);
  const approvedServices = services.filter(s => s.approved);

  const handleBook = (serviceId) => {
    alert(`Booked service ${serviceId}`);
  };

  return (
    <div className="service-booking">
      <h2>Service Booking</h2>
      <div className="services">
        {approvedServices.map((service) => (
          <div key={service.id} className="service-card">
            <h3>{service.name}</h3>
            <button onClick={() => handleBook(service.id)}>Book</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceBooking;
