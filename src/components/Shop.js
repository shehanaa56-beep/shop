import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Shop = () => {
  const { products } = useContext(AppContext);
  const approvedProducts = products.filter(p => p.approved);

  const handleBuy = (productId) => {
    alert(`Purchased product ${productId}`);
  };

  return (
    <div className="shop">
      <h2>Shop</h2>
      <div className="products">
        {approvedProducts.map((product) => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <button onClick={() => handleBuy(product.id)}>Buy</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
