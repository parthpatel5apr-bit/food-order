import React from "react";
import "./about.css";

const About = () => {
  return (
    <div className="about-container">
      <div className="about-inner">
        <header className="about-header">
          <p className="est-text">EST. 2026</p>
          <h1>Our <span>Culinary Journey</span></h1>
          <div className="title-underline"></div>
        </header>

        <section className="about-content-grid">
          <div className="about-image-container">
            {/* Using a high-quality reliable kitchen image */}
            <img 
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80" 
              alt="Our Kitchen" 
              className="featured-image"
            />
            <div className="image-overlay-glow"></div>
          </div>

          <div className="about-text-content">
            <h2>We don't just cook,<br /> we create <span>experiences.</span></h2>
            <p className="description">
              Foodies started with a simple idea: Premium food should be accessible to everyone. 
              Our chefs use organic ingredients and traditional recipes with a modern twist to 
              bring you flavors that tell a story.
            </p>

            <div className="stats-row">
              <div className="stat-item">
                <h3>50+</h3>
                <p>Signature Dishes</p>
              </div>
              <div className="stat-item">
                <h3>12</h3>
                <p>Expert Chefs</p>
              </div>
              <div className="stat-item">
                <h3>10k</h3>
                <p>Happy Clients</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;