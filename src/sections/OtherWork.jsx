import { Reveal } from '../motion.jsx';

export default function OtherWork() {
  return (
    <section id={"other"}>
        <Reveal as="p" className={"eyebrow"}>Other work</Reveal>
        <Reveal as="h2">More things I've built</Reveal>
        <Reveal as="p" className={"lede"}>Energy analytics, my dissertation project and two job simulations.</Reveal>
        <div className={"others"}>
          <Reveal as="article" className={"card other"}>
            <h3><a href={"https://github.com/Dinesh-0707/energy_tracker"}>UK Energy Price &amp; Carbon Tracker</a></h3>
            <p className={"kind"}>Data pipeline and SQL analytics</p>
            <p>When is electricity cheapest and greenest? A Python and PostgreSQL pipeline over a year of half-hourly London data. Modelled with hindsight, smart EV charging cost £469 a year against £1,312 at 6pm.</p>
          </Reveal>
          <Reveal as="article" className={"card other"} delay={0.08}>
            <h3>Forensic voice comparison</h3>
            <p className={"kind"}>MSc dissertation, Aston University</p>
            <p>A voice comparison tool built with SpeechBrain speaker embeddings. It is separate from the later Emotion &amp; Speaker Verification research above.</p>
          </Reveal>
          <Reveal as="article" className={"card other"}>
            <h3><a href={"https://github.com/Dinesh-0707/british-airways-data-science-forage"}>British Airways data science</a></h3>
            <p className={"kind"}>Forage job simulation, not employment</p>
            <p>Lounge eligibility estimates and a booking completion model on 50,000 customer records (ROC-AUC 0.765).</p>
          </Reveal>
          <Reveal as="article" className={"card other"} delay={0.08}>
            <h3><a href={"https://github.com/Dinesh-0707/quantium-data-analytics-forage"}>Quantium retail analytics</a></h3>
            <p className={"kind"}>Forage job simulation, not employment</p>
            <p>Customer segmentation and a trial-store assessment. Sales rose in the trial stores, but none of the results was statistically significant at the 5% level.</p>
          </Reveal>
        </div>
      </section>
  );
}
