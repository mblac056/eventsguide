import { formatTime, sameDay } from '../lib/time';
import { CloseIcon, RefreshIcon, SearchIcon } from './Icons';

export type ViewMode = 'now' | 'guide';

interface ToolbarProps {
  view: ViewMode;
  onViewChange: (v: ViewMode) => void;
  query: string;
  onQueryChange: (q: string) => void;
  cursor: Date;
  isLive: boolean;
  onShift: (minutes: number) => void;
  onNow: () => void;
  onRefresh: () => void;
}

export function Toolbar({
  view,
  onViewChange,
  query,
  onQueryChange,
  cursor,
  isLive,
  onShift,
  onNow,
  onRefresh,
}: ToolbarProps) {
  const dayLabel = sameDay(cursor, new Date())
    ? 'Today'
    : cursor.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });

  return (
    <div className="toolbar">
      <div className="toolbar__view" role="tablist" aria-label="View mode">
        <button
          role="tab"
          aria-selected={view === 'now'}
          className={`view__btn ${view === 'now' ? 'is-active' : ''}`}
          onClick={() => onViewChange('now')}
        >
          On now
        </button>
        <button
          role="tab"
          aria-selected={view === 'guide'}
          className={`view__btn ${view === 'guide' ? 'is-active' : ''}`}
          onClick={() => onViewChange('guide')}
        >
          Guide
        </button>
      </div>

      <div className="toolbar__scrub" role="group" aria-label="Time shown">
        <button className="scrub__btn" onClick={() => onShift(-60)} aria-label="Back 1 hour">
          −1h
        </button>
        <button className="scrub__btn" onClick={() => onShift(-15)} aria-label="Back 15 minutes">
          −15m
        </button>
        <button
          className={`scrub__time ${isLive ? 'is-live' : ''}`}
          onClick={onNow}
          title={isLive ? 'Showing live now' : 'Jump back to now'}
        >
          <span className="scrub__clock">{formatTime(cursor)}</span>
          <span className="scrub__day">{isLive ? 'Live' : `${dayLabel} · back to live`}</span>
        </button>
        <button className="scrub__btn" onClick={() => onShift(15)} aria-label="Forward 15 minutes">
          +15m
        </button>
        <button className="scrub__btn" onClick={() => onShift(60)} aria-label="Forward 1 hour">
          +1h
        </button>
      </div>

      <div className="toolbar__search">
        <SearchIcon className="toolbar__search-icon" />
        <input
          type="search"
          className="toolbar__input"
          placeholder="Search the schedule"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          aria-label="Search the schedule"
        />
        {query && (
          <button className="iconbtn toolbar__clear" onClick={() => onQueryChange('')} aria-label="Clear search">
            <CloseIcon />
          </button>
        )}
      </div>

      <button className="iconbtn" onClick={onRefresh} title="Refresh schedule" aria-label="Refresh schedule">
        <RefreshIcon />
      </button>
    </div>
  );
}
