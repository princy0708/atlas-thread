export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-wrap">
      <div className="container">
        <div className="footer-panel glass-panel">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="brand">
                <span className="brand-emblem" aria-hidden="true">
                  AT
                </span>
                <span className="brand-text">
                  <strong>Atlas Thread</strong>
                  <small>50 Years of Excellence</small>
                </span>
              </div>
              <p>
                Processed by <strong>Atlas Threads Industry (India)</strong>. Crafting high-tenacity spun polyester and
                heavy-duty threads trusted across India for 50 years.
              </p>
            </div>

            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                <li>
                  <a href="#home">Home</a>
                </li>
                <li>
                  <a href="#about">About (50-Year Legacy)</a>
                </li>
                <li>
                  <a href="#products">Products</a>
                </li>
                <li>
                  <a href="#contact">Contact &amp; Map</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Our Products</h4>
              <ul>
                <li>
                  <a href="#products">Atlas Super 300 Mtr</a>
                </li>
                <li>
                  <a href="#products">Atlas Gold 300 Mtr</a>
                </li>
                <li>
                  <a href="#products">Atlas New Pack 185 Mtr</a>
                </li>
                <li>
                  <a href="#products">Do Hathi Chhap No. 10</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contact Details</h4>
              <ul className="contact-list">
                <li>
                  <span className="label">Phone:</span>
                  <a href="tel:+918813034500">+91 88130 34500</a>
                </li>
                <li>
                  <span className="label">Email:</span>
                  <a href="mailto:bhaskarsharma375@gmail.com">bhaskarsharma375@gmail.com</a>
                </li>
                <li>
                  <span className="label">Address:</span>
                  <span>Hisar – Chandigarh Highway, Danoda Kalan, Haryana 126152</span>
                </li>
                <li>
                  <span className="label">Hours:</span>
                  <span>Mon – Sat, 9:30 AM – 7:30 PM</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {currentYear} Atlas Thread Industry (India). All rights reserved.</p>
            <p className="heritage-note">Proudly Made in India · 50 Years Anniversary</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
