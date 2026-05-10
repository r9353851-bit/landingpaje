const NAV_LINKS     = ['Explore', 'Resources', 'Pricing', 'Community'];
const COMPANY_LINKS = ['Careers', 'Contact', 'Blog', 'Legal'];
const SOCIAL_LINKS  = ['Instagram', 'Twitter', 'LinkedIn', 'YouTube'];
const SOCIALS_SHORT = ['f', 'in', 'tw', 'yt'];

export default function Footer() {
  return (
    <footer>
      {/* ═══════════════ LINK GRID ═══════════════ */}
      <div className="footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <div className="nav-logo">Vr<span>Story</span></div>
          <p>
            An interactive tool that makes it easy for anyone to produce
            engaging digital experiences and VR storytelling.
          </p>
        </div>

        {/* Navigation */}
        <div className="footer-col">
          <h4>Navigation</h4>
          <ul>
            {NAV_LINKS.map(link => (
              <li key={link}><a href="#">{link}</a></li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            {COMPANY_LINKS.map(link => (
              <li key={link}><a href="#">{link}</a></li>
            ))}
          </ul>
        </div>

        {/* Social */}
        <div className="footer-col">
          <h4>Social</h4>
          <ul>
            {SOCIAL_LINKS.map(link => (
              <li key={link}><a href="#">{link}</a></li>
            ))}
          </ul>
        </div>
      </div>

      {/* ═══════════════ BOTTOM BAR ═══════════════ */}
      <div className="footer-bottom">
        <span>© 2024 VrStory. All Rights Reserved</span>
        <div className="social-links">
          {SOCIALS_SHORT.map(s => (
            <button className="social-btn" key={s}>{s}</button>
          ))}
        </div>
      </div>
    </footer>
  );
}