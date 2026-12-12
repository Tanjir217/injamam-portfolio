const services = [
  ['PPC & PAID ADVERTISING', ['GOOGLE ADS', 'YOUTUBE ADS', 'META ADS'], 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop', 'PPC Marketing'],
  ['CONVERSION RATE OPTIMIZATION', ['CRO AUDITS', 'A/B TESTING', 'FUNNELS'], 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop', 'CRO Optimization'],
  ['SOCIAL MEDIA MARKETING', ['ORGANIC GROWTH', 'BRAND BUILDING', 'TIKTOK'], 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2574&auto=format&fit=crop', 'Social Media'],
  ['BRAND & CONTENT STRATEGY', ['SEO COPYWRITING', 'EMAIL MARKETING', 'POSITIONING'], 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2670&auto=format&fit=crop', 'Brand Strategy'],
];

export default function Services() {
  return (
    <div id="services">
      <div className="text-banner">
        <div className="marquee-track">
          <span className="solid">SERVICES &mdash; </span><span className="outlined">SERVICES &mdash; </span>
          <span className="solid">SERVICES &mdash; </span><span className="outlined">SERVICES &mdash; </span>
          <span className="solid">SERVICES &mdash; </span><span className="outlined">SERVICES &mdash; </span>
          <span className="solid">SERVICES &mdash; </span><span className="outlined">SERVICES &mdash; </span>
        </div>
      </div>
      <div className="services">
        {services.map(([title, tags, image, alt], index) => (
          <div className={`serv-box ${index === 1 ? 'serv-box2' : index === 0 ? 'serv-box-1' : ''}`} key={title}>
            <div className="service-pill-card">
              <div className="service-info">
                <div className="step-number">{index + 1}</div>
                <div className="service-details">
                  <h2>{title}</h2>
                  <div className="tags-row">{tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                </div>
              </div>
              <div className="service-image-box"><img src={image} alt={alt} /></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
