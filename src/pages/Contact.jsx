export default function Contact() {
  return (
    <div id="contact-section">
      <div className="contact-container">
        <div className="contact-info">
          <h2>STRUGGLING TO GET RESULTS?<br />LET&apos;S TALK.</h2>
          <p className="contact-promo-text">Book your free strategy call today. For a limited time, I’m offering a <strong>FREE custom marketing audit</strong> to identify areas for improvement and give you a personalized roadmap for scaling your business.</p>
          <div className="contact-details"><p><a href="mailto:injamam@gmail.com">injamam@gmail.com</a> &nbsp;//&nbsp; <a href="tel:+880123456789">+880 1234 567 89</a></p></div>
          <div className="contact-profile-card">
            <img src="images/about-img.png" alt="Injamamul Huq" />
            <div className="profile-details">
              <h4>INJAMAMUL HUQ</h4><p>Digital Marketing Expert</p>
              <div className="profile-socials">
                <a href="YOUR_FACEBOOK_LINK" className="mobile-only-social" target="_blank" rel="noreferrer"><FaFacebookF className="icon-glyph" aria-hidden="true" /></a>
                <a href="YOUR_LINKEDIN_LINK" className="mobile-only-social" target="_blank" rel="noreferrer"><FaLinkedinIn className="icon-glyph" aria-hidden="true" /></a>
                <a href="https://www.fiverr.com/dropship__guru" target="_blank" rel="noreferrer"><img src="https://cdn.simpleicons.org/fiverr/000000" style={{ width: '18px', height: '18px' }} alt="Fiverr" /></a>
                <a href="https://www.upwork.com/freelancers/dminjamamulhoq" target="_blank" rel="noreferrer"><img src="https://cdn.simpleicons.org/upwork/000000" style={{ width: '18px', height: '18px' }} alt="Upwork" /></a>
              </div>
            </div>
          </div>
        </div>
        <div className="contact-form-wrapper" id="contactForm">
          <form action="#" method="post">
            <input type="text" name="Name" placeholder="Name" required />
            <input type="email" placeholder="Email" name="Email" required />
            <textarea name="Message" placeholder="Message (What are you struggling with?)" rows="5" required></textarea>
            <button type="submit" className="submit-btn" id="submit-btn">CLAIM MY FREE AUDIT</button>
          </form>
        </div>
      </div>
    </div>
  );
}
import { FaFacebookF, FaLinkedinIn } from 'react-icons/fa6';

