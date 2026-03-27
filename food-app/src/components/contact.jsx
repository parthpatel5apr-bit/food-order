import React from "react";
import "./contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      <div className="contact-glass">
        <div className="contact-left">
          <h2>Connect <span>With Us</span></h2>
          <p>Questions? Comments? We’re all ears.</p>
          
          <div className="contact-methods">
            <div className="method">
              <div className="icon">📍</div>
              <div className="text"><h4>Location</h4><p>Mumbai, India</p></div>
            </div>
            <div className="method">
              <div className="icon">📞</div>
              <div className="text"><h4>Phone</h4><p>+91 98765 43210</p></div>
            </div>
            <div className="method">
              <div className="icon">✉️</div>
              <div className="text"><h4>Email</h4><p>hello@foodies.com</p></div>
            </div>
          </div>
        </div>

        <form className="contact-right" onSubmit={(e) => e.preventDefault()}>
          <div className="input-group">
            <input type="text" placeholder="Your Name" required />
          </div>
          <div className="input-group">
            <input type="email" placeholder="Your Email" required />
          </div>
          <div className="input-group">
            <textarea placeholder="Message" rows="4" required></textarea>
          </div>
          <button type="submit" className="submit-btn">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;