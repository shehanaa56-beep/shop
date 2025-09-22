import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const AdminPanel = () => {
  const {
    products,
    services,
    users,
    registrationsPerWard,
    approveProduct,
    rejectProduct,
    approveService,
    rejectService
  } = useContext(AppContext);

  const pendingProducts = products.filter(p => !p.approved);
  const pendingServices = services.filter(s => !s.approved);

  return (
    <div className="admin-panel">
      <h2>Admin Panel</h2>

      <h3>Pending Products</h3>
      <ul>
        {pendingProducts.map((product) => (
          <li key={product.id}>
            {product.name} (by Partner {product.channelPartnerId})
            <button onClick={() => approveProduct(product.id)}>Approve</button>
            <button onClick={() => rejectProduct(product.id)}>Reject</button>
          </li>
        ))}
      </ul>

      <h3>Pending Services</h3>
      <ul>
        {pendingServices.map((service) => (
          <li key={service.id}>
            {service.name} (by Partner {service.channelPartnerId})
            <button onClick={() => approveService(service.id)}>Approve</button>
            <button onClick={() => rejectService(service.id)}>Reject</button>
          </li>
        ))}
      </ul>

      <h3>User Registrations per Ward</h3>
      <ul>
        {Object.entries(registrationsPerWard).map(([ward, count]) => (
          <li key={ward}>{ward}: {count} users</li>
        ))}
      </ul>

      <h3>All Users</h3>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.location.state}, {user.location.district}, {user.location.assembly}, {user.location.panchayath}, {user.location.ward}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminPanel;
