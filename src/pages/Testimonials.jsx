const testimonials = [
  ['https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1000&auto=format&fit=crop', 'Sophia Reynolds', 'Injamam completely transformed our online presence. His PPC strategy brought in highly qualified leads within the first month, and our sales have never been higher.', 'SOPHIA REYNOLDS', 'Founder, eCommerce Brand'],
  ['https://images.unsplash.com/photo-1600486913747-55e5470d6f40?q=80&w=1000&auto=format&fit=crop', 'Daniel Roberts', 'The data-driven approach he uses is incredible. He rebuilt our sales funnel and optimized our conversion rate, resulting in a 40% increase in revenue this quarter.', 'DANIEL ROBERTS', 'CEO, Tech Startup'],
];

export default function Testimonials() {
  return (
    <div id="client-review-main">
      <div className="client-review-main">
        <h2 className="review-main-title">HONEST TESTIMONIALS FROM CLIENTS HIGHLIGHTING MY <br /> COMMITMENT TO QUALITY, PERFORMANCE, &amp; USER-FOCUSED <br /> MARKETING THAT DELIVERS REAL RESULTS</h2>
        <div className="client-reviews">
          {testimonials.map(([image, alt, review, name, role]) => (
            <div className="client-rev-card" key={name}>
              <div className="client-image-wrapper">
                <img src={image} alt={alt} />
                <div className="play-btn"><FaPlay className="icon-glyph" aria-hidden="true" /></div>
              </div>
              <div className="client-text-content">
                <div className="review-top-row">
                  <span className="quote-mark">“</span>
                  <div className="stars-pill">{[1, 2, 3, 4, 5].map((star) => <FaStar className="icon-glyph" aria-hidden="true" key={star} />)}</div>
                </div>
                <p className="review-text">{review}</p>
                <div className="client-info"><h4>{name}</h4><p>{role}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
import { FaPlay, FaStar } from 'react-icons/fa6';

