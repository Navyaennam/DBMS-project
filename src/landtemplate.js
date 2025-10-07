import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from './header';
import './landtemplate.css'; // Assuming you keep CSS separate

function LandTemplate() {
  const navigate = useNavigate();

  // Function to open location in Google Maps
  const openInGoogleMaps = () => {
    const location = document.getElementById('location').value;
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;
    window.open(googleMapsUrl, '_blank');
  };

  const handleBuyClick = () => {
    navigate('/finance');
  };

  return (
    <div>
      <Header />
      <div className="land-template">
        <img src="path/to/land-image.jpg" alt="Land" className="land-image-top-left" />
        <div className="land-container">
          <h1 className="land-title">Land Registration Details</h1>
          <div className="land-input-div">
            <input type="text" id="owner-name-input" className="land-wide-input" placeholder="Owner Name" />
          </div>
          <div className="land-input-div">
            <input type="text" id="location" className="land-wide-input" placeholder="Location" />
          </div>
          <div className="land-input-div">
            <input type="text" id="price" name="price" className="land-wide-input" placeholder="Price" />
          </div>
          <div className="land-input-div">
            <input type="text" id="acres" name="acres" className="land-wide-input" placeholder="Acres" />
          </div>
          <div className="land-input-div">
            <input type="text" id="registration-number" name="registration-number" className="land-wide-input" placeholder="Registration Number" />
          </div>
          <div className="land-input-div">
            <input type="text" id="survey-number-input" name="survey-number" className="land-wide-input" placeholder="Survey Number" />
          </div>
          <div className="land-input-div">
            <input type="text" id="latitude-input" name="latitude" className="land-wide-input" placeholder="Latitude" />
          </div>
          <div className="land-input-div">
            <input type="text" id="longitude-input" name="longitude" className="land-wide-input" placeholder="Longitude" />
          </div>
          <div className="land-input-div">
            <input type="text" id="history-input" name="history" className="land-wide-input" placeholder="History" />
          </div>

          <button type="button" onClick={openInGoogleMaps} className="land-button-wide-input">
            Open in Google Maps
          </button>

          <button type="button" onClick={handleBuyClick} className="land-button-wide-input">
            <Link to="/finance" className="link-no-style">Buy</Link>
          </button>
        </div>
      </div>
    </div>
  );
}

export default LandTemplate;
