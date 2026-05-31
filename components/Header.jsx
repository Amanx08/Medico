import { useState } from 'react';

const Header = ({ activeSection, onToggleMobileNav, onNavLinkClick, mobileNavActive }) => {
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
    onNavLinkClick();
    setPrimaryOpen(false);
    setDeepOpen(false);
  };

  return (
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
          <a href="#hero" className="logo d-flex align-items-center me-auto" onClick={handleLinkClick}>
            <h1 className="sitename">Medilab</h1>
          </a>
          <nav id="navmenu" className="navmenu">
            <ul>
              <li>
                <a href="#hero" className={activeSection === 'hero' ? 'active' : ''} onClick={handleLinkClick}>
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className={activeSection === 'about' ? 'active' : ''} onClick={handleLinkClick}>
                  About
                </a>
              </li>
              <li>
                <a href="#services" className={activeSection === 'services' ? 'active' : ''} onClick={handleLinkClick}>
                  Services
                </a>
              </li>
              <li>
                <a href="#departments" className={activeSection === 'departments' ? 'active' : ''} onClick={handleLinkClick}>
                  Departments
                </a>
              </li>
              <li>
                <a href="#doctors" className={activeSection === 'doctors' ? 'active' : ''} onClick={handleLinkClick}>
                  Doctors
                </a>
              </li>
              <li className={primaryOpen ? 'dropdown active' : 'dropdown'}>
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
              </li>
              <li>
                <a href="#contact" className={activeSection === 'contact' ? 'active' : ''} onClick={handleLinkClick}>
                  Contact
                </a>
              </li>
            </ul>
            <i
              className={`mobile-nav-toggle d-xl-none bi ${mobileNavActive ? 'bi-x' : 'bi-list'}`}
              onClick={onToggleMobileNav}
            />
          </nav>
          <a className="cta-btn d-none d-sm-block" href="#appointment" onClick={handleLinkClick}>
            Make an Appointment
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
