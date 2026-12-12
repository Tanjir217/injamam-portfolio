import { FaArrowUp } from 'react-icons/fa6';

export default function Footer() {
  return (
    <div id="footer-section">
      <div className="footer-top">
        <div className="footer-availability">
          <div className="status-indicator"><div className="pulsing-dot"></div><h4>CURRENT STATUS</h4></div>
          <p>Available for new eCommerce projects.</p>
        </div>
        <div className="back-to-top"><a href="#home"><FaArrowUp className="icon-glyph" aria-hidden="true" /></a></div>
        <div className="footer-copy"><h4>Injamam Agency</h4><p>&copy; 2026 Injamam Theme. All right reserved</p></div>
      </div>
      <div className="footer-bottom"><h1 className="giant-footer-text">INJAMAM</h1></div>
    </div>
  );
}
