const values = [
  {
    title: 'Design-first',
    description: 'Every page is crafted for clarity, balance, and visual consistency.',
  },
  {
    title: 'Performance focused',
    description: 'Lightweight builds that load quickly and feel smooth to use.',
  },
  {
    title: 'Human centered',
    description: 'Content and navigation shaped around real visitor needs.',
  },
];

export default function About() {
  return (
    <section className="section">
      <p className="eyebrow">About us</p>
      <h1>Guiding brands through the digital tide</h1>
      <p className="lead">
        WaveGuide is a small team focused on building approachable, modern websites.
        We combine thoughtful design with practical engineering so your message travels
        further — without unnecessary complexity.
      </p>
      <div className="card-grid">
        {values.map((value) => (
          <article key={value.title} className="card">
            <h3>{value.title}</h3>
            <p>{value.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
