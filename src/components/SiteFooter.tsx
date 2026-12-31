import { Link } from 'react-router-dom';
import { Fairground } from './Fairground';

export function SiteFooter() {
  return (
    <footer className="footer">
      <Fairground />
      <div className="footer__ground">
        <div className="footer__inner">
          <Link to="/" className="footer__brand">
            Events Guide
          </Link>
          <nav className="footer__links" aria-label="Events Guide">
            <Link to="/">All events</Link>
            <Link to="/terms">Terms &amp; privacy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
