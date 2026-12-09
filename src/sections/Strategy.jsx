import { Reveal } from '../motion.jsx';
import { STRATEGY } from '../projects.js';

export default function Strategy() {
  return (
    <section id="strategy">
      <Reveal as="h2" className="big">Strategy &amp; Consulting</Reveal>
      <Reveal as="p" className="lede">Business strategy work built on public evidence, with every figure traced to its source.</Reveal>
      <div className="projects">
        {STRATEGY.map((p, i) => (
          <Reveal as="a" className="card proj" href={`#/project/${p.id}`} key={p.id} delay={(i % 2) * 0.06}>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <span className="open" aria-hidden="true">View case study &rarr;</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
