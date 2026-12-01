/*
 * The page is one night: the top is 18:00 and the bottom is 06:00.
 * This clock shows where in the night the reader is, and publishes the same
 * progress as --night-progress for the hairline under the header.
 */
import { useEffect, useState } from 'react';

const START_MINUTES = 18 * 60;
const NIGHT_MINUTES = 12 * 60;
const STEP_MINUTES = 5;

function timeAt(progress) {
  const elapsed = Math.round((progress * NIGHT_MINUTES) / STEP_MINUTES) * STEP_MINUTES;
  const minutes = START_MINUTES + elapsed;
  const hh = String(Math.floor(minutes / 60) % 24).padStart(2, '0');
  const mm = String(minutes % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

export default function NightClock() {
  const [time, setTime] = useState(() => timeAt(0));

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      document.documentElement.style.setProperty('--night-progress', progress.toFixed(4));
      setTime(timeAt(progress));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <p className="night-clock" aria-hidden="true" title="Scroll to move through the night, from 18:00 to 06:00">
      {time}
    </p>
  );
}
