import React from 'react';
import Header from './header';
import './landclass.css';
import { Link, useNavigate } from 'react-router-dom';

function LandClass() {
  const navigate = useNavigate();

  const addToWishlist = (event) => {
    event.preventDefault();
    alert('Added to Wishlist!');
    event.stopPropagation();
  };

  const handleRedirect = () => {
    navigate('/landtemplate'); // Update with the correct route path for LandTemplate
  };

  return (
    <div>
      <Header />
      <div className="container-css">
        <h1>Land Classification</h1>
        <h2 className="left-aligned">Welcome!</h2>

        <h2 className="left-aligned subheading">Government Lands:</h2>
        <div className="image-row">
          {Array.from({ length: 5 }).map((_, index) => (
            <div className="image-wrapper nav-button" key={index} onClick={handleRedirect}>
              <img src={`https://via.placeholder.com/100?text=Land+Image+${index + 1}`} alt={`Land Image ${index + 1}`} />
              <p>Number of Acres: </p>
              <p>Locality: </p>
              <p>Total Price: </p>
              <button className="wishlist-button-css" onClick={addToWishlist}>Add to Wishlist</button>
            </div>
          ))}
        </div>
        <Link to="/govtlands">
          <button className="show-more-button" id="government">Show more</button>
        </Link>

        <h2 className="left-aligned subheading">Non-Government Lands:</h2>
        <div className="image-row">
          {Array.from({ length: 5 }).map((_, index) => (
            <div className="image-wrapper nav-button" key={index} onClick={handleRedirect}>
              <img src={`https://via.placeholder.com/100?text=Land+Image+${index + 1}`} alt={`Land Image ${index + 1}`} />
              <p>Current Owner: </p>
              <p>Number of Acres: </p>
              <p>Locality: </p>
              <p>Total Price: </p>
              <button className="wishlist-button-css" onClick={addToWishlist}>Add to Wishlist</button>
            </div>
          ))}
        </div>
        <Link to="/nongovtlands">
          <button className="show-more-button" id="non-government">Show more</button>
        </Link>
      </div>
    </div>
  );
}

export default LandClass;
