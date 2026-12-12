import { FaPlus } from 'react-icons/fa6';

export default function Home() {
  return (
    <div className="home">
      <div className="heading-txt">
        <h1>dig<span>i</span>tal</h1>
        <div className="heading-btm-txt">
          <h2>marketing</h2>
          <h2>expert</h2>
        </div>
      </div>
      <div className="home-main-content">
        <div className="home-left-box home-box">
          <div className="home-box-content">
            <div className="home-left-box-content">
              <p>HI, I AM INJAMAM.</p>
              <p style={{ fontSize: '13px', marginTop: '8px', color: '#444', fontWeight: 500 }}>
                A data-driven Digital Marketing Expert helping eCommerce businesses scale.
              </p>
              <div className="home-left-box-content-list">
                <ul>
                  <li><FaPlus className="icon-glyph" aria-hidden="true" /><span>Digital Marketing</span></li>
                  <li><FaPlus className="icon-glyph" aria-hidden="true" /><span>CRO Services</span></li>
                  <li><FaPlus className="icon-glyph" aria-hidden="true" /><span>PPC Marketing</span></li>
                  <li><FaPlus className="icon-glyph" aria-hidden="true" /><span>Content Marketing</span></li>
                  <li><FaPlus className="icon-glyph" aria-hidden="true" /><span>Social Media Marketing</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="home-img">
          <img src="images/main-img.png" alt="Injamam" />
        </div>
        <div className="home-right-box home-box">
          <div className="home-box-content">
            <div className="home-right-box-top-content">
              <div className="home-right-box-content-box1 right-box-content">
                <div className="right-box-number"><p>300%</p></div>
                <div className="right-box-txt"><p>average ROI boost</p></div>
              </div>
              <div className="home-right-box-content-box2 right-box-content">
                <div className="right-box-number"><p>10X<span className="plus" style={{ color: 'white' }}>+</span></p></div>
                <div className="right-box-txt"><p>traffic &amp; sales scaling</p></div>
              </div>
            </div>
            <div className="home-right-box-bottom-content right-box-content">
              <div className="img-box">
                <div className="right-box-img"><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" alt="Client" /></div>
                <div className="right-box-img"><img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop" alt="Client" /></div>
                <div className="right-box-img"><img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" alt="Client" /></div>
                <div className="right-box-img"><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" alt="Client" /></div>
              </div>
              <div className="right-box-number"><p>150<span className="plus">+</span></p></div>
              <div className="right-box-txt"><p>happy founders scaled</p></div>
            </div>
          </div>
        </div>
      </div>
      <div className="home-bottom-conection">
        <div className="home-bottom-content">
          <div className="orange-dot">
            <div className="orange-dot-white-area"><div className="orange-dot-orange-area"></div></div>
          </div>
          <div className="text-box">
            <h2>Skyrocket Your eCommerce Business with Proven Digital Marketing Strategies That Convert</h2>
          </div>
          <div className="button" id="view-projects-btn">
            <button className="home-btn projects-btn">view projects</button>
          </div>
        </div>
      </div>
    </div>
  );
}
