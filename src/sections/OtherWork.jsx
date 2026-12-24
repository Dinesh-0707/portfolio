import { Reveal } from '../motion.jsx';

export default function OtherWork() {
  return (
    <section id={"other"}>
        <Reveal as="p" className={"eyebrow"}>Other work</Reveal>
        <Reveal as="h2">More things I've built</Reveal>
        <Reveal as="p" className={"lede"}>Research, an AI agent and two industry job simulations.</Reveal>
        <div className={"others"}>
          <Reveal as="article" className={"card other"}>
            <h3><a href={"research/Navaneethan_Emotional_Mismatch_Speaker_Verification.pdf"}>Forensic voice comparison and emotion</a></h3>
            <p className={"kind"}>MSc dissertation and follow-on research paper</p>
            <p>For my dissertation I built a voice comparison tool using SpeechBrain speaker embeddings. My follow-on paper tests three speaker-verification models on two emotional speech corpora. When two recordings differ in emotion, the error rate roughly doubles (4.9% to 8.8%). Differences in pitch and vocal effort account for a quarter to a half of that gap. The live demo runs the model in your browser. <a href={"https://dinesh-0707.github.io/emotion-speaker-verification/"}>Live demo</a> · <a href={"research/Navaneethan_Emotional_Mismatch_Speaker_Verification.pdf"}>Paper (PDF)</a> · <a href={"https://github.com/Dinesh-0707/emotion-speaker-verification"}>Code</a></p>
          </Reveal>
          <Reveal as="article" className={"card other"} delay={0.08}>
            <h3><a href={"https://github.com/Dinesh-0707/law-firm-intake"}>Intake</a></h3>
            <p className={"kind"}>AI enquiry assistant for small law firms</p>
            <p>A Gemini agent with tool calls that checks conflicts against a Postgres database and drafts replies for a solicitor to approve. <a href={"https://law-firm-intake-sage.vercel.app/"}>Demo</a></p>
          </Reveal>
          <Reveal as="article" className={"card other"}>
            <h3><a href={"https://github.com/Dinesh-0707/british-airways-data-science-forage"}>British Airways data science</a></h3>
            <p className={"kind"}>Forage job simulation</p>
            <p>Review sentiment analysis and a booking prediction model on 50,000 customer records (ROC-AUC 0.765).</p>
          </Reveal>
          <Reveal as="article" className={"card other"} delay={0.08}>
            <h3><a href={"https://github.com/Dinesh-0707/Quantium-data-analytics-forage"}>Quantium retail analytics</a></h3>
            <p className={"kind"}>Forage job simulation</p>
            <p>Customer segmentation and a trial-store test showing a sales uplift that was not statistically significant.</p>
          </Reveal>
        </div>
      </section>
  );
}
