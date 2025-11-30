import React from 'react';

export default function Home({ navigate }){
  return (
    <div className="page home-page">
      <section className="hero hero-dark">
        <div className="hero-content">
          <h1>Smart City Management</h1>
          <p>Access municipal services, infrastructure info and public amenities.</p>
          <div className="hero-actions">
            <button className="primary" onClick={() => navigate('user-portal')}>Explore Services</button>
           
          </div>
        </div>
      </section>

      <h2 className="section-title"><span className="accent-bar"></span>City Overview</h2>
      <section className="features">
        <div className="feature-card" onClick={() => navigate('user-portal')}>
          <i className="fa-solid fa-gavel fa-2x"></i>
          <h3>Public Services</h3>
          <p>Licenses, certificates, permits and citizen services.</p>
        </div>

        <div className="feature-card" onClick={() => navigate('user-portal')}>
          <i className="fa-solid fa-road fa-2x"></i>
          <h3>Infrastructure</h3>
          <p>Roads, water supply, electricity and street lighting systems.</p>
        </div>

        <div className="feature-card" onClick={() => navigate('user-portal')}>
          <i className="fa-solid fa-tree fa-2x"></i>
          <h3>Amenities</h3>
          <p>Parks, hospitals, schools, libraries and transit stations.</p>
        </div>
      </section>

      <h2 className="section-title"><span className="accent-bar"></span>Quick Access</h2>
      <section className="quick-access">
        <div className="qa-card" onClick={() => navigate('user-portal')}>
          <h3>Search Services</h3>
          <p>Find city services and amenities</p>
        </div>
        <div className="qa-card" onClick={() => navigate('user-portal')}>
          <h3>Report Issue</h3>
          <p>Report infrastructure problems</p>
        </div>
        <div className="qa-card" onClick={() => navigate('user-portal')}>
          <h3>Submit Feedback</h3>
          <p>Share your suggestions</p>
        </div>
        <div className="qa-card" onClick={() => navigate('admin-auth')}>
          <h3>Admin Login / Register</h3>
          <p>Manage city data</p>
        </div>
      </section>
    </div>
  );
}
