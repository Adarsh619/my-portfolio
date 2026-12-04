import { PERSON, RESUME_URL } from '@/data/portfolio';

const ext = { target: '_blank', rel: 'noopener noreferrer' };

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <h2 data-reveal>Hiring for a full-stack role? I’d like to hear about it.</h2>
        <div className="actions" data-reveal>
          <a className="btn btn-primary" href={`mailto:${PERSON.email}`}>Email me</a>
          <a className="btn" href={PERSON.linkedin} {...ext}>LinkedIn ↗</a>
          <a className="btn" href={PERSON.github} {...ext}>GitHub ↗</a>
          <a className="btn" href={RESUME_URL} {...ext}>Resume · PDF, 2 pages</a>
        </div>
        <p className="contact-mail">{PERSON.email}</p>
      </div>
    </section>
  );
}
