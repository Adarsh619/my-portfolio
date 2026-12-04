import { SectionHeading } from './ui';
import { PERSON } from '@/data/portfolio';

export default function About() {
  return (
    <section id="about" className="section band">
      <div className="wrap">
        <SectionHeading num="04" title="About" />
        <p className="about-text" data-reveal>{PERSON.bio}</p>
      </div>
    </section>
  );
}
