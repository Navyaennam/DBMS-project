import React from 'react';
import Header from './header';
import { Link, useNavigate } from 'react-router-dom';
import './nongovtlands.css';

const NonGovtLands = () => {
  const navigate = useNavigate();

  const handleRedirect = () => {
    navigate('/landtemplate'); // Update with the correct route path for LandTemplate
  };

  return (
    <div>
      <Header />
      <div className="wishlist">
        <h1 className="main-heading">Non-Government Lands</h1>
        <div className="products">
          {Array.from({ length: 9 }).map((_, index) => (
            <div className={`product product${index + 1} nav-button`} key={index} onClick={handleRedirect}>
              <img src={`https://via.placeholder.com/100?text=Land+Image+${index + 1}`} alt={`Land Image ${index + 1}`} />
              <div className="owner-name">Owner Name</div>
              <div className="address">Address</div>
              <div className="price">Price</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NonGovtLands;
