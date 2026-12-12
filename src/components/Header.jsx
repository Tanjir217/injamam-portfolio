import { FaBars, FaBriefcase, FaEnvelope, FaFacebookF, FaHouse, FaInstagram, FaLinkedinIn, FaUser, FaYoutube } from 'react-icons/fa6';

const iconProps = { className: 'icon-glyph', ariaHidden: true };

export default function Header() {
  return (
    <div className="nav flx">
      <div id="dropdown-menu" className="dropdown-hidden">
        <a href="#home">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="#works">Works</a><a href="#contact-section">Contact</a>
      </div>
      <div className="mobile-bottom-nav">
        <a href="#home"><FaHouse {...iconProps} /><span>Home</span></a><a href="#about"><FaUser {...iconProps} /><span>About</span></a><a href="#services"><FaBriefcase {...iconProps} /><span>Services</span></a><a href="#contact-section"><FaEnvelope {...iconProps} /><span>Contact</span></a>
      </div>
      <div className="logo"><p>INJAMAM</p></div>
      <div className="social flx">
        <div className="box icon"><a href="https://www.facebook.com/dminjamamul" target="_blank" rel="noreferrer"><FaFacebookF {...iconProps} /></a></div>
        <div className="box icon"><a href="https://www.instagram.com/dm_injamam" target="_blank" rel="noreferrer"><FaInstagram {...iconProps} /></a></div>
        <div className="box icon"><a href="https://www.youtube.com/@injamamul_hoq" target="_blank" rel="noreferrer"><FaYoutube {...iconProps} /></a></div>
        <div className="box icon"><a href="https://www.linkedin.com/in/injamamul-hoq/" target="_blank" rel="noreferrer"><FaLinkedinIn {...iconProps} /></a></div>
      </div>
      <div className="others flx">
        <div className="box" id="menu-btn"><a href="#"><FaBars {...iconProps} /></a></div>
        <div className="button" id="cv-btn"><button className="home-btn">DOWNLOAD CV</button></div>
      </div>
    </div>
  );
}
