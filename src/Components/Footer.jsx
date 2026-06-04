import "./Footer.scss";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>MyWebsite</h3>
        <p>Building modern web experiences with React.</p>
      </div>

      <div className="footer-links">
        <a href="https://github.com/">Home</a>
        <a href="https://github.com/" >About</a>
        <a href="https://github.com/">Contact</a>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Naveed Aijaz. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;