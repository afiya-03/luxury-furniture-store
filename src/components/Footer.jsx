import "./Footer.css";

function Footer() {
  return (
    <footer
      className="footer-section"
      data-aos="fade-up"
    >
      <div className="footer-container">

        <div className="footer-box">
          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>Products</li>
            <li>Wishlist</li>
            <li>Contact</li>
          </ul>
        </div>



        <div className="footer-box">
          <h3>Categories</h3>

          <ul>
            <li>Sofa</li>
            <li>Bed</li>
            <li>Chair</li>
            <li>Dining</li>
          </ul>
        </div>



        <div className="footer-box">
          <h3>Follow Us</h3>

          <div className="social-icons">
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
            <a href="#">YouTube</a>
          </div>
        </div>



        <div className="footer-box">
          <h3>Policies</h3>

          <ul>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

      </div>



      <div className="footer-bottom">
        <p>
          © 2026 Luxury Furniture. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;