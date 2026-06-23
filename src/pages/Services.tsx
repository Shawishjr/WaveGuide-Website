const services = [
  {
    title: 'Website design & build',
    description: 'Custom marketing sites tailored to your brand, audience, and goals.',
  },
  {
    title: 'Content structure',
    description: 'Information architecture that helps visitors find what they need fast.',
  },
  {
    title: 'Launch & support',
    description: 'Deployment, performance tuning, and ongoing updates when you need them.',
  },
];

export default function Services() {
  return (
    <section className="section">
      <p className="eyebrow">Services</p>
      <h1>Everything you need to go live</h1>
      <p className="lead">
        From first sketch to production launch, WaveGuide delivers focused web
        experiences that look great and work reliably.
      </p>
      <div className="card-grid">
        {services.map((service) => (
          <article key={service.title} className="card">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
