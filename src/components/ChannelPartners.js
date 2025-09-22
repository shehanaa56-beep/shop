import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

const ChannelPartners = () => {
  const { channelPartners, addChannelPartner, addProduct, addService } = useContext(AppContext);
  const [partnerName, setPartnerName] = useState('');
  const [productName, setProductName] = useState('');
  const [serviceName, setServiceName] = useState('');
  const [selectedPartnerId, setSelectedPartnerId] = useState(null);
  const [message, setMessage] = useState('');

  const handleAddPartner = (e) => {
    e.preventDefault();
    if (!partnerName) return;
    const newPartner = { id: Date.now(), name: partnerName, products: [], services: [] };
    addChannelPartner(newPartner);
    setPartnerName('');
    setMessage('Channel Partner added successfully.');
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!productName || !selectedPartnerId) return;
    addProduct({ id: Date.now(), name: productName, channelPartnerId: selectedPartnerId });
    setProductName('');
    setMessage('Product submitted for approval.');
  };

  const handleAddService = (e) => {
    e.preventDefault();
    if (!serviceName || !selectedPartnerId) return;
    addService({ id: Date.now(), name: serviceName, channelPartnerId: selectedPartnerId });
    setServiceName('');
    setMessage('Service submitted for approval.');
  };

  return (
    <div className="channel-partners">
      <h2>Channel Partners</h2>
      <form onSubmit={handleAddPartner}>
        <input
          type="text"
          placeholder="New Channel Partner Name"
          value={partnerName}
          onChange={(e) => setPartnerName(e.target.value)}
          required
        />
        <button type="submit">Add Channel Partner</button>
      </form>

      <h3>Existing Channel Partners</h3>
      <ul>
        {channelPartners.map((partner) => (
          <li key={partner.id}>
            <strong>{partner.name}</strong>
          </li>
        ))}
      </ul>

      <h3>Add Product</h3>
      <form onSubmit={handleAddProduct}>
        <select
          value={selectedPartnerId || ''}
          onChange={(e) => setSelectedPartnerId(Number(e.target.value))}
          required
        >
          <option value="" disabled>Select Channel Partner</option>
          {channelPartners.map((partner) => (
            <option key={partner.id} value={partner.id}>{partner.name}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          required
        />
        <button type="submit">Submit Product</button>
      </form>

      <h3>Add Service</h3>
      <form onSubmit={handleAddService}>
        <select
          value={selectedPartnerId || ''}
          onChange={(e) => setSelectedPartnerId(Number(e.target.value))}
          required
        >
          <option value="" disabled>Select Channel Partner</option>
          {channelPartners.map((partner) => (
            <option key={partner.id} value={partner.id}>{partner.name}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Service Name"
          value={serviceName}
          onChange={(e) => setServiceName(e.target.value)}
          required
        />
        <button type="submit">Submit Service</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default ChannelPartners;
