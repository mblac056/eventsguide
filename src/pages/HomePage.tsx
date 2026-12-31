import { Link } from 'react-router-dom';
import { ArrowIcon } from '../components/Icons';
import { SiteFooter } from '../components/SiteFooter';
import { useBoards } from '../hooks/useBoards';

export function HomePage() {
  const { boards, isMock, loading, error, reload } = useBoards();

  return (
    <div className="page">
      <div className="app app--narrow">
        <header className="home__head">
          <h1 className="home__title">Events Guide</h1>
          <p className="home__intro">Pick an event to see what’s on now and what’s up next.</p>
        </header>

        {isMock && (
          <div className="banner">
            Showing <strong>sample data</strong>. Run <code>npm run dev:live</code> to load your folder.
          </div>
        )}

        <main className="content">
          {loading && <div className="state">Loading events…</div>}

          {error && (
            <div className="state state--error">
              <p>{error}</p>
              <button className="btn" onClick={reload}>
                Try again
              </button>
            </div>
          )}

          {!loading && !error && boards.length === 0 && (
            <div className="empty">No events yet. Check back soon.</div>
          )}

          {!loading && !error && boards.length > 0 && (
            <nav className="board-list" aria-label="Events">
              {boards.map((board) => (
                <Link key={board.slug} className="board-list__link" to={`/${board.slug}`}>
                  <span>{board.title}</span>
                  <ArrowIcon width="22" height="22" />
                </Link>
              ))}
            </nav>
          )}
        </main>
      </div>
      <SiteFooter />
    </div>
  );
}
