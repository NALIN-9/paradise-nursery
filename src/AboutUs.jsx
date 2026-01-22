import React from 'react';

const AboutUs = () => {
  return (
    <div className="about-us">
      <div className="about-container" style={{
        backgroundColor: 'white',
        borderRadius: '10px',
        padding: '2rem',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        <h2 style={{ color: '#2ecc71', marginBottom: '1rem' }}>About Paradise Nursery</h2>

        <section style={{ marginBottom: '2rem' }}>
          <h3 style={{ color: '#27ae60', marginBottom: '0.5rem' }}>Our Story</h3>
          <p style={{ lineHeight: '1.6', color: '#555' }}>
            Paradise Nursery was founded with a passion for bringing nature closer to every home. 
            What started as a small local nursery has grown into a trusted online destination for 
            plant enthusiasts of all levels. We believe that plants not only enhance the beauty of 
            a space but also improve air quality and overall well-being.
          </p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h3 style={{ color: '#27ae60', marginBottom: '0.5rem' }}>Our Mission</h3>
          <p style={{ lineHeight: '1.6', color: '#555' }}>
            To provide high-quality plants and gardening products that inspire people to create 
            their own green spaces. We are committed to sustainable practices and helping our 
            customers succeed in their plant parenting journey.
          </p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h3 style={{ color: '#27ae60', marginBottom: '0.5rem' }}>Why Choose Us?</h3>
          <ul style={{ lineHeight: '1.8', color: '#555', paddingLeft: '1.5rem' }}>
            <li>🌿 Wide selection of healthy, high-quality plants</li>
            <li>📚 Expert care guides and planting tips</li>
            <li>🚚 Fast and safe delivery</li>
            <li>💚 Eco-friendly packaging</li>
            <li>🤝 Dedicated customer support</li>
            <li>♻️ Sustainable gardening practices</li>
          </ul>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h3 style={{ color: '#27ae60', marginBottom: '0.5rem' }}>Our Values</h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem'
          }}>
            <div style={{
              backgroundColor: '#f0fdf4',
              padding: '1rem',
              borderRadius: '8px',
              borderLeft: '4px solid #2ecc71'
            }}>
              <h4 style={{ color: '#27ae60', marginBottom: '0.5rem' }}>Quality</h4>
              <p style={{ color: '#555', fontSize: '0.9rem' }}>
                We source only the healthiest plants from trusted growers.
              </p>
            </div>
            <div style={{
              backgroundColor: '#f0fdf4',
              padding: '1rem',
              borderRadius: '8px',
              borderLeft: '4px solid #2ecc71'
            }}>
              <h4 style={{ color: '#27ae60', marginBottom: '0.5rem' }}>Sustainability</h4>
              <p style={{ color: '#555', fontSize: '0.9rem' }}>
                We are committed to environmentally responsible practices.
              </p>
            </div>
            <div style={{
              backgroundColor: '#f0fdf4',
              padding: '1rem',
              borderRadius: '8px',
              borderLeft: '4px solid #2ecc71'
            }}>
              <h4 style={{ color: '#27ae60', marginBottom: '0.5rem' }}>Customer Care</h4>
              <p style={{ color: '#555', fontSize: '0.9rem' }}>
                Your satisfaction is our top priority.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h3 style={{ color: '#27ae60', marginBottom: '0.5rem' }}>Get in Touch</h3>
          <p style={{ lineHeight: '1.6', color: '#555' }}>
            Have questions? We'd love to hear from you!
          </p>
          <p style={{ color: '#2ecc71', fontWeight: 'bold' }}>
            📧 Email: info@paradisenursery.com<br />
            📞 Phone: 1-800-PLANTS-1<br />
            📍 Location: Garden City, Green Valley
          </p>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;
