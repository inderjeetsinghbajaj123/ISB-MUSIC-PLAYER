import { NavLink } from "react-router-dom";
import { FaHeart, FaSearch } from "react-icons/fa";
import { IoIosHome } from "react-icons/io";
import { RiPlayListFill } from "react-icons/ri";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="app-footer">
      <div className="footer-banner">
        <div>
          <span className="footer-banner-kicker">ISB MUSIC PLAYER</span>
          <p>Every mood deserves a soundtrack.</p>
        </div>
        <NavLink to="/search" className="footer-discover-link" onClick={scrollToTop}>
          Find your next track
          <FaSearch aria-hidden="true" />
        </NavLink>
      </div>

      <div className="footer-main">
        <div className="footer-link-group">
          <h2>Discover</h2>
          <NavLink to="/" onClick={scrollToTop}>
            <IoIosHome aria-hidden="true" /> Home
          </NavLink>
          <NavLink to="/search" onClick={scrollToTop}>
            <FaSearch aria-hidden="true" /> Explore music
          </NavLink>
        </div>

        <div className="footer-link-group">
          <h2>Your music</h2>
          <NavLink to="/playlist" onClick={scrollToTop}>
            <RiPlayListFill aria-hidden="true" /> Library &amp; queue
          </NavLink>
          <NavLink to="/like" onClick={scrollToTop}>
            <FaHeart aria-hidden="true" /> Liked songs
          </NavLink>
        </div>

        <div className="footer-link-group">
          <h2>Company</h2>
          <NavLink to="/info/about" onClick={scrollToTop}>About us</NavLink>
          <NavLink to="/info/help" onClick={scrollToTop}>Help &amp; feedback</NavLink>
        </div>

        <div className="footer-link-group">
          <h2>Legal</h2>
          <NavLink to="/info/terms" onClick={scrollToTop}>Terms and conditions</NavLink>
          <NavLink to="/info/privacy" onClick={scrollToTop}>Privacy policy</NavLink>
          <NavLink to="/info/cookies" onClick={scrollToTop}>Cookies</NavLink>
          <NavLink to="/info/accessibility" onClick={scrollToTop}>Accessibility</NavLink>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-copyright">
          <span>
            © {new Date().getFullYear()} ISB Music Player. All rights reserved.
          </span>
          <span className="footer-credit">
            Made with <span aria-label="love">❤️</span> by{" "}
            <strong>INDERJEET</strong>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
