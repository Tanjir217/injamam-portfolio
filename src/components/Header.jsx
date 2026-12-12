export default function Header() {
  return (
    <div className="nav flx">
      <div id="dropdown-menu" className="dropdown-hidden">
        <a href="#home">Home</a><a href="#about">About</a><a href="#services">Services</a><a href="#works">Works</a><a href="#contact-section">Contact</a>
      </div>
      <div className="mobile-bottom-nav">
        <a href="#home"><i className="fa-solid fa-house"></i><span>Home</span></a><a href="#about"><i className="fa-solid fa-user"></i><span>About</span></a><a href="#services"><i className="fa-solid fa-briefcase"></i><span>Services</span></a><a href="#contact-section"><i className="fa-solid fa-envelope"></i><span>Contact</span></a>
      </div>
      <div className="logo"><p>INJAMAM</p></div>
      <div className="social flx">
        <div className="box icon"><a href="https://www.facebook.com/dminjamamul" target="_blank" rel="noreferrer"><i className="fa-brands fa-facebook-f"></i></a></div>
        <div className="box icon"><a href="https://www.instagram.com/dm_injamam" target="_blank" rel="noreferrer"><i className="fa-brands fa-instagram"></i></a></div>
        <div className="box icon"><a href="https://www.youtube.com/@injamamul_hoq" target="_blank" rel="noreferrer"><i className="fa-brands fa-youtube"></i></a></div>
        <div className="box icon"><a href="https://www.linkedin.com/in/injamamul-hoq/" target="_blank" rel="noreferrer"><i className="fa-brands fa-linkedin"></i></a></div>
      </div>
      <div className="others flx">
        <div className="box" id="menu-btn"><a href="#"><i className="fa-solid fa-bars"></i></a></div>
        <div className="button" id="cv-btn"><button className="home-btn">DOWNLOAD CV</button></div>
      </div>
    </div>
  );
}
