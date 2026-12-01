import { lexicon } from '../data/lexicon.js';
import './Lexicon.css';

export default function Lexicon() {
  return (
    <section id="lexicon" className="lexicon" aria-labelledby="lexicon-title">
      <div className="lexicon__head">
        <h2 id="lexicon-title" className="section-title">
          Words for the night
        </h2>
        <p className="section-intro">A short lexicon, so you can follow the group chat.</p>
      </div>

      <dl className="lexicon__list">
        {lexicon.map((entry) => (
          <div className="lexicon__entry" key={entry.term}>
            <dt className="lexicon__term">{entry.term}</dt>
            <dd className="lexicon__meaning">{entry.meaning}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
