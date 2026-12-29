import { useState } from "react";

const INITIAL_FORM = {
  fullName: "",
  phone: "",
  email: "",
  interest: "Atlas Super 300 Mtr",
  message: ""
};

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ text: "", isError: false });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { fullName, phone, email, interest, message } = formData;
    if (!fullName.trim() || !phone.trim() || !email.trim() || !message.trim()) {
      setStatus({ text: "Please fill in all required fields before submitting.", isError: true });
      return;
    }

    setStatus({
      text: `Thank you, ${fullName.trim()}! Your enquiry for "${interest}" has been received. We will contact you shortly.`,
      isError: false
    });
    setFormData(INITIAL_FORM);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-heading">
          <span className="pill-badge">Get In Touch</span>
          <h2>Connect With Atlas Thread</h2>
          <p>
            Looking for wholesale cartons, custom shade matching, or dealership enquiries? Send us a message or visit us.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-form-card glass-panel">
            <h3>Send an Enquiry</h3>
            <p className="form-intro">Fill out the form below and our team will respond promptly.</p>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fullName">Your Name</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="e.g. Rajesh Sharma"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="e.g. +91 88130 34500"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="e.g. bhaskarsharma375@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="interest">Product Interest</label>
                  <select
                    id="interest"
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                  >
                    <option value="Atlas 800 Mtr (Super Fine)">Atlas 800 Mtr (Super Fine · 40 Pcs)</option>
                    <option value="Power Green Poly (300 Mtr)">Power Green Poly (300 Mtr · Base Quality)</option>
                    <option value="Atlas Super 300 Mtr">Atlas Super (300 Mtr)</option>
                    <option value="Atlas Gold 300 Mtr">Atlas Gold (300 Mtr)</option>
                    <option value="Atlas New Pack 185 Mtr">Atlas New Pack (185 Mtr)</option>
                    <option value="Do Hathi Chhap No. 10">Do Hathi Chhap (No. 10)</option>
                    <option value="100-Shade Master Box">100-Shade Master Box</option>
                    <option value="1x5 & LL Yarn Bundles">1x5 &amp; LL Yarn Bundles</option>
                    <option value="Industrial Cones">Industrial Cones</option>
                    <option value="Bulk / Dealership">Bulk / Dealership Enquiry</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Tell us about your required quantity, shades, or delivery location..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn-primary submit-btn">
                Send Message
              </button>
              <div
                className={`form-status${status.isError ? " error" : ""}`}
                role="status"
                aria-live="polite"
              >
                {status.text}
              </div>
            </form>
          </div>

          <div className="contact-map-card glass-panel">
            <div className="map-header">
              <div>
                <h3>Find Us on Google Maps</h3>
                <p>Atlas Threads Industry · Danoda Kalan, Haryana 126152</p>
              </div>
              <a
                href="https://maps.app.goo.gl/4Nn1s712rMDaYbDm6?g_st=aw"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-btn small-btn"
              >
                Open Maps &#8599;
              </a>
            </div>

            <div className="map-frame-wrap">
              <iframe
                title="Atlas Threads Industry Location on Google Maps"
                src="https://www.google.com/maps?q=ATLAS+THREADS+INDUSTRY,+Hisar,+Chandigarh+Highway,+Danoda+Kalan,+Haryana+126152&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="map-quick-info">
              <div className="quick-info-item glass-card">
                <strong>Factory &amp; Dispatch</strong>
                <span>Hisar – Chandigarh Hwy, Danoda Kalan, Haryana 126152</span>
              </div>
              <div className="quick-info-item glass-card">
                <strong>Business Hours</strong>
                <span>Mon – Sat · 9:30 AM – 7:30 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
