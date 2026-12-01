import { sounds } from '../data/sounds.js';
import './Sounds.css';

export default function Sounds() {
  return (
    <section id="sounds" className="sounds" aria-labelledby="sounds-title">
      <div className="sounds__head">
        <h2 id="sounds-title" className="section-title">
          The sounds
        </h2>
        <p className="section-intro">
          Six kinds of music you will hear before the night is over, and where each one comes from.
        </p>
      </div>

      <ul className="sounds__list">
        {sounds.map((sound) => (
          <li className="sound" key={sound.name}>
            <h3 className="sound__name">{sound.name}</h3>
            <p className="sound__origin">{sound.origin}</p>
            <p className="sound__text">{sound.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
