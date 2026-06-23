const contactMethods = [
  {
    title: 'Email',
    detail: 'hello@waveguide.com',
    href: 'mailto:hello@waveguide.com',
  },
  {
    title: 'Phone',
    detail: '+1 (555) 987-6543',
    href: 'tel:+15559876543',
  },
  {
    title: 'Location',
    detail: 'Remote-first, serving clients worldwide.',
  },
];

export default function Contact() {
  return (
    <section className="section">
      <p className="eyebrow">Contact</p>
      <h1>Let&apos;s start your project</h1>
      <p className="lead">
        Have a question or ready to build? Reach out and we&apos;ll get back to you
        within one business day.
      </p>
      <div className="card-grid">
        {contactMethods.map((method) => (
          <article key={method.title} className="card">
            <h3>{method.title}</h3>
            {method.href ? (
              <a href={method.href} className="contact-link">
                {method.detail}
              </a>
            ) : (
              <p>{method.detail}</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
