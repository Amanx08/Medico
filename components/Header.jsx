import { useState } from 'react';
import Link from 'next/link';

const Header = ({ onToggleMobileNav, mobileNavActive }) => {
  const [primaryOpen, setPrimaryOpen] = useState(false);
  const [deepOpen, setDeepOpen] = useState(false);

  const handlePrimaryToggle = (event) => {
    event.preventDefault();
    setPrimaryOpen((current) => !current);
  };

  const handleDeepToggle = (event) => {
    event.preventDefault();
    setDeepOpen((current) => !current);
  };

  const handleLinkClick = () => {
    setPrimaryOpen(false);
    setDeepOpen(false);
  };

  return (
    <>
    <header id="header" className="header sticky-top">
      <div className="topbar d-flex align-items-center">
        <div className="container d-flex justify-content-center justify-content-md-between">
          <div className="contact-info d-flex align-items-center">
            <i className="bi bi-envelope d-flex align-items-center">
              <a href="mailto:contact@example.com">contact@example.com</a>
            </i>
            <i className="bi bi-phone d-flex align-items-center ms-4">
              <span>+1 5589 55488 55</span>
            </i>
          </div>
          <div className="social-links d-none d-md-flex align-items-center">
            <a href="#" className="twitter">
              <i className="bi bi-twitter-x" />
            </a>
            <a href="#" className="facebook">
              <i className="bi bi-facebook" />
            </a>
            <a href="#" className="instagram">
              <i className="bi bi-instagram" />
            </a>
            <a href="#" className="linkedin">
              <i className="bi bi-linkedin" />
            </a>
          </div>
        </div>
      </div>
      <div className="branding d-flex align-items-center">
        <div className="container position-relative d-flex align-items-center justify-content-between">
          <Link href="/" className="logo d-flex align-items-center me-auto" onClick={handleLinkClick}>
            <h1 className="sitename">Medilab</h1>
          </Link>
          <nav id="navmenu" className="navmenu">
            <ul>
              {/* <li>
                <Link href="/" onClick={handleLinkClick}>
                  Home
                </Link>
              </li> */}
              <li>
                <Link href="/about" onClick={handleLinkClick}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" onClick={handleLinkClick}>
                  Services
                </Link>
              </li>
              <li>
                <Link href="/departments" onClick={handleLinkClick}>
                  Departments
                </Link>
              </li>
              <li>
                <Link href="/doctors" onClick={handleLinkClick}>
                  Doctors
                </Link>
              </li>
              {/* <li className={primaryOpen ? 'dropdown active' : 'dropdown'}>
                <a href="#" onClick={handlePrimaryToggle}>
                  <span>Dropdown</span> <i className="bi bi-chevron-down toggle-dropdown" />
                </a>
                <ul className={primaryOpen ? 'dropdown-active' : ''}>
                  <li>
                    <a href="#" onClick={(event) => event.preventDefault()}>
                      Dropdown 1
                    </a>
                  </li>
                  <li className={deepOpen ? 'dropdown active' : 'dropdown'}>
                    <a href="#" onClick={handleDeepToggle}>
                      <span>Deep Dropdown</span> <i className="bi bi-chevron-down toggle-dropdown" />
                    </a>
                    <ul className={deepOpen ? 'dropdown-active' : ''}>
                      <li>
                        <a href="#" onClick={(event) => event.preventDefault()}>
                          Deep Dropdown 1
                        </a>
                      </li>
                      <li>
                        <a href="#" onClick={(event) => event.preventDefault()}>
                          Deep Dropdown 2
                        </a>
                      </li>
                      <li>
                        <a href="#" onClick={(event) => event.preventDefault()}>
                          Deep Dropdown 3
                        </a>
                      </li>
                      <li>
                        <a href="#" onClick={(event) => event.preventDefault()}>
                          Deep Dropdown 4
                        </a>
                      </li>
                      <li>
                        <a href="#" onClick={(event) => event.preventDefault()}>
                          Deep Dropdown 5
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <a href="#" onClick={(event) => event.preventDefault()}>
                      Dropdown 2
                    </a>
                  </li>
                  <li>
                    <a href="#" onClick={(event) => event.preventDefault()}>
                      Dropdown 3
                    </a>
                  </li>
                  <li>
                    <a href="#" onClick={(event) => event.preventDefault()}>
                      Dropdown 4
                    </a>
                  </li>
                </ul>
              </li> */}
              <li>
                <Link href="/contact" onClick={handleLinkClick}>
                  Contact
                </Link>
              </li>
            </ul>
            <i
              className={`mobile-nav-toggle d-xl-none bi ${mobileNavActive ? 'bi-x' : 'bi-list'}`}
              onClick={onToggleMobileNav}
            />
          </nav>
          <Link className="cta-btn d-none d-sm-block" href="/contact" onClick={handleLinkClick}>
            Make an Appointment
          </Link>
        </div>
      </div>

    </header>
   

    </>
    
  );
};

export default Header;
