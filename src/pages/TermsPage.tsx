import { SiteFooter } from '../components/SiteFooter';

export function TermsPage() {
  return (
    <div className="page">
      <main className="app app--narrow terms">
        <h1 className="home__title">Terms &amp; privacy</h1>

        <h2>Schedules can change</h2>
        <p>
          Events Guide shows schedules supplied by each event. Times, venues and acts can change
          without notice, so check with the event itself before relying on anything here.
        </p>

        <h2>Using the site</h2>
        <p>
          Events Guide is provided as is, without a guarantee that it will always be available,
          complete or accurate.
        </p>

        <h2>Links to other sites</h2>
        <p>
          Event pages may link to maps, tickets or other websites. Those sites have their own terms
          and privacy policies.
        </p>

        <h2>Privacy</h2>
        <p>
          You don’t need an account to use Events Guide. We use Google Analytics, which uses cookies,
          to understand how the site is used.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
