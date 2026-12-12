export default function About() {
  return (
    <div id="about">
      <div className="about-rating-rev-growth-box">
        <div className=" about-client-box">
          <div className="client-rating-box">
            <div className="rating-rev-number">4.8/5</div>
            <div className="rating-rev-txt"><p>average rating from our clients</p></div>
          </div>
        </div>
        <div className="about-client-box">
          <div className="client-rev-box">
            <div className="rating-rev-number"><p>1.15M</p><p className="plus">+</p></div>
            <div className="rating-rev-txt"><p>in client revenue growth</p></div>
          </div>
        </div>
      </div>
      <div className="about">
        <div className="about-header-txt">
          <p>Ready to see your traffic soar, leads multiply, and sales skyrocket? Let me show you how. I maximize your eCommerce potential with tailored, data-driven strategies that deliver consistent results.</p>
        </div>
        <div className="about-main">
          <div className="about-img"><img src="images/about-img.png" alt="Injamam About" /></div>
          <div className="about-main-txt">
            <div className="main-txt">
              <p style={{ marginBottom: '15px' }}>Are you tired of pouring money into marketing strategies that don’t deliver? You deserve better. I specialize in data-driven eCommerce marketing, helping businesses grow and thrive in the digital space. I don&apos;t just run ads; I build high-converting sales funnels, manage high-performing PPC campaigns, and optimize your conversion rates.</p>
              <p>My proven 6-step framework takes the guesswork out of marketing: <strong>Discover, Define, Design, Develop, Deploy, and Deliver</strong>. By handling the strategy and execution from start to finish, I give you more time to focus on what actually matters—growing your business.</p>
            </div>
            <div className="exp">
              <div className="exp-number">5<span className="plus">+</span></div>
              <div className="exp-text">years of experience</div>
              <div className="exp-orange-dot"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
