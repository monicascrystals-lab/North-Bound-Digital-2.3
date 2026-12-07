function SiteFooter({ onOpenCookieSettings }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>© {new Date().getFullYear()} North Bound Digital™. All rights reserved.</span>
        <div className="footer-contact-links">
          <a href="mailto:studio@northbounddigital.co.za">
            studio@northbounddigital.co.za
          </a>
          <a href="tel:+27766115666">+27 76 611 5666</a>
          <a href="https://wa.me/27766115666">WhatsApp</a>
        </div>
        <nav className="footer-legal-links" aria-label="Legal">
          <button className="footer-legal-link" type="button" disabled>
            Terms and Conditions
          </button>
          <button className="footer-legal-link" type="button" disabled>
            Privacy Policy
          </button>
          <button className="footer-cookie-settings" type="button" onClick={onOpenCookieSettings}>
            Cookie settings
          </button>
        </nav>
        <span>Websites built to move your business forward.</span>
      </div>
    </footer>
  );
}

export default SiteFooter;
