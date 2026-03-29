import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      {/* Left Side */}
      <div className="footer-left">
        <h2 className="logo">Patala Bhairavi</h2>
        <p>
          Enter the world of darkness and mystery.<br />
          Stories that haunt your mind and soul.<br />
          Dare to explore the unknown.
        </p>
      </div>

      {/* Right Side */}
      <div className="footer-right">
        <h3>Support Us</h3>
        <p>Follow us on</p>

        <div className="socials">
          <a href="#">Twitter</a>
          <a href="#">Instagram</a>
          <a href="#">YouTube</a>
        </div>
      </div>

    </footer>
  );
}