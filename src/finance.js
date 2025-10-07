import React from 'react';
import Header from './header';
import { Link, useNavigate } from 'react-router-dom';
import './finance.css';

function Finance() {
  const navigate = useNavigate();

  const LandDetails = () => (
    <div className="finance-land-details">
      <img src="https://via.placeholder.com/150" alt="Land" />
      <div className="finance-details">
        <p><strong>Owner:</strong></p>
        <p><strong>Address:</strong></p>
        <p><strong>Area Length:</strong></p>
        <p><strong>Price:</strong></p>
      </div>
    </div>
  );

  const PriceSection = () => (
    <div className="finance-price-section">
      <p><strong>Price of the Land:</strong></p>
    </div>
  );

  const TaxesSection = () => (
    <div className="finance-taxes-section">
    <p className="finance-taxes-title"><strong>Taxes:</strong></p>
    <p className="finance-property-tax">Property Tax:</p>
    <p className="finance-registration-tax">Registration Tax:</p>
    <p className="finance-service-tax">Service Tax:</p>
    </div>
  );

  const TotalAmount = () => (
    <div className="finance-total-amount">
      <p><strong>Total Amount:</strong></p>
    </div>
  );

  const BuyButton = () => (
    <div className="finance-buy-button">
      <button className="buy-button" type="button" onClick={() => navigate('/transactionpage')}>
        Buy
      </button>
    </div>
  );

  return (
    <div className="finance-app">
      <div className="finance-container">
        <LandDetails />
        <PriceSection />
        <TaxesSection />
        <TotalAmount />
        <BuyButton />
      </div>
    </div>
  );
}

export default Finance;
