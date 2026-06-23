import { Link } from 'react-router-dom';

const features = [
  {
    title: 'Clear direction',
    description: 'Structured layouts and messaging that guide visitors to what matters.',
  },
  {
    title: 'Responsive by default',
    description: 'A seamless experience across desktop, tablet, and mobile screens.',
  },
  {
    title: 'Built to grow',
    description: 'Start simple today and expand your site as your needs evolve.',
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">Welcome to WaveGuide</p>
        <h1>Ride the wave of modern web design</h1>
        <p className="lead">
          WaveGuide helps you launch a polished online presence with clean design,
          fast performance, and pages that feel effortless to navigate.
        </p>
        <div className="hero-actions">
          <Link to="/services" className="btn btn-primary">
            Explore services
          </Link>
          <Link to="/contact" className="btn btn-secondary">
            Get in touch
          </Link>
        </div>
      </section>

      <section className="section">
        <h2>Why WaveGuide?</h2>
        <div className="card-grid">
          {features.map((feature) => (
            <article key={feature.title} className="card">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
