import type { NowEvent } from '../types';
import { formatEventDates } from '../lib/schedule';
import { ArrowIcon } from './Icons';
import { Balloon } from './Balloon';

interface EventHeaderProps {
  title: string;
  event: NowEvent;
  link?: { label: string; href: string };
}

export function EventHeader({ title, event, link }: EventHeaderProps) {
  const dates = formatEventDates(event);
  return (
    <header className="event">
      <div className="event__text">
        <h1 className="event__title">{title}</h1>
        {dates && <p className="event__dates">{dates}</p>}
        {link && (
          <a className="btn" href={link.href} target="_blank" rel="noopener noreferrer">
            {link.label}
            <ArrowIcon />
          </a>
        )}
      </div>
      <div className="event__balloons" aria-hidden>
        <Balloon />
        <Balloon />
        <Balloon />
      </div>
    </header>
  );
}
