import { Reveal } from '../motion.jsx';

// Add a certification here: its title, who issued it and a link to the certificate.
const CERTS = [
  {
    title: 'Birmingham Legacy, November 2026',
    issuer: 'Common Purpose',
    href: 'assets/certs/common-purpose-birmingham-legacy-2026.jpg',
  },
  {
    title: 'Postgraduate Mentor, 2024 to 2025',
    issuer: 'Aston University Postgraduate Mentoring Scheme',
    href: 'assets/certs/aston-postgraduate-mentoring-2024-2025.pdf',
  },
  {
    title: 'Complete MLOps Bootcamp With 10+ End To End ML Projects',
    issuer: 'Udemy',
    href: 'https://ude.my/UC-455d0444-10c6-40ad-af8e-c19b3182cf62',
  },
  {
    title: 'Databricks Fundamentals Accreditation',
    issuer: 'Databricks Academy',
    href: 'assets/certs/databricks-fundamentals-accreditation.png',
  },
  {
    title: 'Certified Data Analyst Professional',
    issuer: 'NIIT, powered by StackRoute',
    href: 'assets/certs/niit-certified-data-analyst.jpg',
  },
  {
    title: 'Data Science Job Simulation, British Airways',
    issuer: 'Forage',
    href: 'https://www.theforage.com/completion-certificates/tMjbs76F526fF5v3G/NjynCWzGSaWXQCxSX_tMjbs76F526fF5v3G_38gAxsPFbDfLFbGdg_1775992315651_completion_certificate.pdf',
  },
  {
    title: 'Data Analytics Job Simulation, Quantium',
    issuer: 'Forage',
    href: 'https://www.theforage.com/completion-certificates/32A6DqtsbF7LbKdcq/NkaC7knWtjSbi6aYv_32A6DqtsbF7LbKdcq_38gAxsPFbDfLFbGdg_1775896611767_completion_certificate.pdf',
  },
];

export default function Certifications() {
  return (
    <section id="certifications">
      <Reveal as="p" className="eyebrow">Certifications</Reveal>
      <Reveal as="h2">Certifications</Reveal>
      <div className="certs">
        {CERTS.map((c, i) => (
          <Reveal as="a" className="card cert" href={c.href} target="_blank" rel="noopener" key={c.title} delay={(i % 3) * 0.08}>
            <div><b>{c.title}</b><span>{c.issuer}</span></div>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
