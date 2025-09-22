import React, { createContext, useState } from 'react';

// Roles: 'admin', 'channelPartner', 'user', 'guest'
export const AppContext = createContext();

const initialStates = {
  users: [], // {id, name, role, location: {state, district, assembly, panchayath, ward}}
  channelPartners: [], // {id, name, products: [], services: []}
  products: [], // {id, name, channelPartnerId, approved: false}
  services: [], // {id, name, channelPartnerId, approved: false}
  registrationsPerWard: {}, // {wardId: count}
  currentUser: { role: 'guest', id: null, name: '' },
};

export const AppProvider = ({ children }) => {
  const [users, setUsers] = useState(initialStates.users);
  const [channelPartners, setChannelPartners] = useState(initialStates.channelPartners);
  const [products, setProducts] = useState(initialStates.products);
  const [services, setServices] = useState(initialStates.services);
  const [registrationsPerWard, setRegistrationsPerWard] = useState(initialStates.registrationsPerWard);
  const [currentUser, setCurrentUser] = useState(initialStates.currentUser);

  // Add user registration with ward limit check
  const registerUser = (user) => {
    const wardKey = getWardKey(user.location);
    const count = registrationsPerWard[wardKey] || 0;
    if (count >= 2) {
      return { success: false, message: 'Registration closed: Only 2 people are allowed per ward.' };
    }
    setUsers([...users, user]);
    setRegistrationsPerWard({ ...registrationsPerWard, [wardKey]: count + 1 });
    return { success: true };
  };

  // Helper to create a unique key for ward
  const getWardKey = ({ state, district, assembly, panchayath, ward }) => {
    return `${state}-${district}-${assembly}-${panchayath}-${ward}`;
  };

  // Add channel partner
  const addChannelPartner = (partner) => {
    setChannelPartners([...channelPartners, partner]);
  };

  // Add product (initially not approved)
  const addProduct = (product) => {
    setProducts([...products, { ...product, approved: false }]);
  };

  // Add service (initially not approved)
  const addService = (service) => {
    setServices([...services, { ...service, approved: false }]);
  };

  // Admin approve product
  const approveProduct = (productId) => {
    setProducts(products.map(p => p.id === productId ? { ...p, approved: true } : p));
  };

  // Admin reject product (remove)
  const rejectProduct = (productId) => {
    setProducts(products.filter(p => p.id !== productId));
  };

  // Admin approve service
  const approveService = (serviceId) => {
    setServices(services.map(s => s.id === serviceId ? { ...s, approved: true } : s));
  };

  // Admin reject service (remove)
  const rejectService = (serviceId) => {
    setServices(services.filter(s => s.id !== serviceId));
  };

  // Simple login simulation
  const login = (user) => {
    setCurrentUser(user);
  };

  const logout = () => {
    setCurrentUser({ role: 'guest', id: null, name: '' });
  };

  return (
    <AppContext.Provider
      value={{
        users,
        channelPartners,
        products,
        services,
        registrationsPerWard,
        currentUser,
        registerUser,
        addChannelPartner,
        addProduct,
        addService,
        approveProduct,
        rejectProduct,
        approveService,
        rejectService,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
