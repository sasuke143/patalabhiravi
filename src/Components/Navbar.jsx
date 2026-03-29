import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        <h1>Patala Bhairavi</h1>
        <span>Enter at your own risk…</span>
      </div>

      {/* Menu */}
      <ul className="menu">
        <li><a href="#">Home</a></li>
        <li><a href="#">Real Experiences</a></li>
        <li><a href="#">Fictional</a></li>
        <li><a href="#">Random</a></li>
        <li><a href="#">Contact Us</a></li>
      </ul>

    </nav>
  );
}