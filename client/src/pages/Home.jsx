import React from 'react';
import Slider from 'react-slick';
import './Home.css';

const Home = () => {
  const sliderSettings = {
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: true,
  };

  return (
    <div className="home-root">
      <header id="home" className="hero">
        <h1 className="hero-title">Nirmaan Volunteer Portal</h1>
        <p className="hero-subtitle">Empowering communities through action. Join us and make an impact!</p>

        <div className="hero-carousel">
          <link rel="stylesheet" href="/slick.css" onLoad={() => {}} />
          <link rel="stylesheet" href="/slick-theme.css" onLoad={() => {}} />
          <Slider {...sliderSettings}>
            <div><img className="carousel-image" src="/vp.jpeg" alt="Slide 1" /></div>
            <div><img className="carousel-image" src="/vp_2.jpeg" alt="Slide 2" /></div>
            <div><img className="carousel-image" src="/vp_3.jpeg" alt="Slide 3" /></div>
          </Slider>
        </div>
      </header>
    </div>
  );
};

export default Home;
