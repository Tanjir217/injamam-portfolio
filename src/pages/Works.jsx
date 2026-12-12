import { FaArrowUpRightFromSquare, FaSquareArrowUpRight } from 'react-icons/fa6';

const projects = [
  ['ECOMMERCE SCALING CAMPAIGN', ['PAID SOCIAL', 'SCALING'], 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2400&auto=format&fit=crop', 'Ecommerce Scaling'],
  ['HIGH-CONVERTING SALES FUNNEL', ['CRO', 'FUNNELS'], 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=2674&auto=format&fit=crop', 'Sales Funnel'],
  ['PPC LEAD GENERATION', ['GOOGLE ADS', 'B2B'], 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=2670&auto=format&fit=crop', 'PPC Lead Gen'],
  ['BRAND POSITIONING & SEO', ['CONTENT', 'SEO'], 'https://images.unsplash.com/photo-1493612276216-ee3925520721?q=80&w=2564&auto=format&fit=crop', 'SEO Strategy'],
];

export default function Works() {
  return (
    <div id="works">
      <div className="work">
        <h1 className="works-bg-text">WORKS</h1>
        <div className="works-grid">
          {projects.map(([title, tags, image, alt], index) => (
            <div className={`project-card works-box-${index + 1}`} key={title}>
              <div className="card-header">
                <div className="card-title-area">
                  <h3>{title}</h3>
                  <div className="card-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
                <div className="card-icon"><FaSquareArrowUpRight className="icon-glyph" aria-hidden="true" /></div>
              </div>
              <div className="card-image-box"><img src={image} alt={alt} /></div>
            </div>
          ))}
          <div className="discover-projects-wrapper">
            <div className="exp porjects-box">
              <div className="exp-text projects-circle">
                <a href="https://www.fiverr.com/dropship__guru" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <p>discover <br /> my projects <FaArrowUpRightFromSquare className="icon-glyph" aria-hidden="true" /></p>
                </a>
              </div>
              <div className="exp-orange-dot"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

