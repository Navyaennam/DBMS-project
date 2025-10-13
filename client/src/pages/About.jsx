import React from 'react';
import './Home.css';

const About = () => {
  return (
    <main className="home-root">
      <section className="container" style={{ padding: '48px 16px' }}>
        <h1 className="hero-title">About Nirmaan</h1>
        <p className="hero-subtitle" style={{ maxWidth: 760 }}>
          Nirmaan Organization is a BITS Pilani alumni-led NGO committed to driving social impact through
          education, skill development, entrepreneurship, health, community development, and social leadership.
        </p>

        <div className="access-card" style={{ gap: 24, gridTemplateColumns: '1fr 1fr' }}>
          <div className="card" style={{ padding: 24 }}>
            <h2 className="home-title" style={{ marginTop: 0 }}>Our Mission</h2>
            <p className="org-description">
              To create a society where everyone is empowered with equality and opportunity through grassroots
              social innovations and a strong volunteer network.
            </p>
          </div>
          <div className="card" style={{ padding: 24 }}>
            <h2 className="home-title" style={{ marginTop: 0 }}>Our Vision</h2>
            <p className="org-description">
              A world where communities thrive with dignity, inclusivity, and sustainable livelihoods through
              quality education and social leadership.
            </p>
          </div>
        </div>

        <div className="card" style={{ padding: 24, marginTop: 24 }}>
          <h3 className="home-title" style={{ marginTop: 0 }}>More Info</h3>
          <p className="org-description">
            [Replace with your detailed content later] Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Phasellus sit amet tristique nibh, a aliquam sem. Integer pulvinar, lorem at suscipit eleifend,
            lacus urna cursus elit, non facilisis turpis est sed nisl. Aenean maximus, dui non ullamcorper
            gravida, augue mi sagittis justo, vitae aliquam erat elit ac arcu.
          </p>
        </div>
      </section>
    </main>
  );
};

export default About;


