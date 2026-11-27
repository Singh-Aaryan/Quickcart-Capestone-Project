import "../css/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>🛒 Instamart</h2>
          <p>
            Fresh groceries delivered to your
            doorstep in just 10 minutes.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>

          <p>🏠 Home</p>
          <p>🛒 Cart</p>
          <p>❤️ Wishlist</p>
          <p>📦 Orders</p>
        </div>

        <div className="footer-section">
          <h3>Support</h3>

          <p>📞 Contact Us</p>
          <p>📧 Email</p>
          <p>🔒 Privacy Policy</p>
          <p>📜 Terms & Conditions</p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>

          <p>📘 Facebook</p>
          <p>📷 Instagram</p>
          <p>💼 LinkedIn</p>
          <p>🐦 Twitter</p>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 Instamart | Developed by Aryan Singh ❤️
      </p>
    </footer>
  );
}

export default Footer;