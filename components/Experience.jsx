import { SectionHeading } from './ui';
import { EXPERIENCE, EDUCATION, CERTIFICATIONS } from '@/data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="section band">
      <div className="wrap">
        <SectionHeading num="02" title="Experience" />
        <div className="rows" data-stagger>
          {EXPERIENCE.map((job) => (
            <div className="row" key={job.company}>
              <p className="when">{job.period}</p>
              <div>
                <h3>{job.role}, {job.company}</h3>
                <p>{job.summary}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="tier-head" data-reveal>Education &amp; certifications</h3>
        <div className="rows rows-compact" data-stagger>
          {[...EDUCATION, ...CERTIFICATIONS].map((e) => (
            <div className="row" key={e.title}>
              <p className="when">{e.period}</p>
              <div><h3>{e.title}</h3><p>{e.org}{e.url && <> · <a className="verify" href={e.url} target="_blank" rel="noopener noreferrer">Verify ↗</a></>}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
