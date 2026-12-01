import { advice, hours } from '../data/night.js';
import './NightHours.css';

export default function NightHours() {
  return (
    <section id="night" className="night" aria-labelledby="night-title">
      <div className="night__head">
        <h2 id="night-title" className="section-title">
          One night, hour by hour
        </h2>
        <p className="section-intro">The order changes from city to city. The shape of the night does not.</p>
      </div>

      <ol className="night__hours">
        {hours.map((hour) => (
          <li className="hour" key={hour.time}>
            <time className="hour__time" dateTime={hour.time}>
              {hour.time}
            </time>
            <div className="hour__body">
              <h3 className="hour__title">{hour.title}</h3>
              <p className="hour__text">{hour.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="night__advice">
        <h3 className="night__advice-title">Before you go out</h3>
        <ul className="night__advice-list">
          {advice.map((item) => (
            <li key={item.title}>
              <strong>{item.title}.</strong> {item.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
