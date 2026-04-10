import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero__grid">
          <div className="home-hero__copy">
            <p className="eyebrow">Operational Confidence</p>
            <h1 className="home-hero__title">Reduce costly mistakes before they hit live systems.</h1>
            <p className="home-hero__subhead">
              PRIM helps teams stop bad changes early, avoid manual cleanup, and handle live operations with more
              confidence.
            </p>
            <div className="button-row home-hero__actions">
              <Link href="/contact" className="button button--primary">
                Schedule a demo
              </Link>
              <Link href="/demo" className="button button--secondary">
                See the platform
              </Link>
            </div>
          </div>

          <div className="home-hero__panel">
            <div className="hero-panel__header">
              <span className="hero-panel__label">PRIM Path</span>
              <span className="hero-panel__meta">From request to safe outcome</span>
            </div>

            <div className="hero-panel__track">
              <div className="hero-panel__step">
                <strong>A request is made</strong>
                <p>Someone starts a change in the product.</p>
              </div>
              <div className="hero-panel__step">
                <strong>It is checked before anything changes</strong>
                <p>PRIM reviews the request before it can affect live systems.</p>
              </div>
              <div className="hero-panel__step">
                <strong>Risky actions are stopped</strong>
                <p>Bad changes are caught before they create downstream problems.</p>
              </div>
            </div>

            <div className="hero-panel__decision">
              <div className="hero-panel__branch">
                <span>Safe actions continue</span>
                <p>The right change is allowed to move forward.</p>
              </div>
              <div className="hero-panel__branch">
                <span>A clear next step is returned</span>
                <p>Teams know what to do next when something needs attention.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-proof">
        <div className="container--content home-proof__row">
          <p>Fewer preventable failures</p>
          <p>Clearer handling when something should stop</p>
          <p>Safer change in live operations</p>
          <p>More confidence across teams</p>
        </div>
      </section>

      <section className="home-band section">
        <div className="container--content home-band__grid">
          <div className="home-band__intro">
            <p className="eyebrow">The problem</p>
            <h2 className="home-band__title">Too many teams find the problem after the damage is done.</h2>
            <p className="home-band__body">
              Wrong changes create support load, manual cleanup, and lost confidence because the system does not stop
              them early enough.
            </p>
          </div>

          <div className="home-band__detail">
            <p className="eyebrow">What changes</p>
            <p className="home-band__body">
              PRIM helps teams catch the issue earlier, respond more clearly, and keep operations moving without
              cleanup becoming the default.
            </p>
            <div className="home-band__rows">
              <div className="home-band__row">
                <strong>Less cleanup</strong>
                <span>Stop avoidable issues before they spread downstream.</span>
              </div>
              <div className="home-band__row">
                <strong>Clearer handling</strong>
                <span>Give teams and clients a clear outcome instead of confusion.</span>
              </div>
              <div className="home-band__row">
                <strong>More confidence</strong>
                <span>Make live operations easier to trust under real conditions.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-logic section">
        <div className="container--content home-logic__shell">
          <div className="home-logic__intro">
            <p className="eyebrow">How it works</p>
            <h2 className="home-logic__title">A clearer path from request to outcome.</h2>
            <p className="home-logic__body">
              PRIM helps products decide what should move forward, what should stop, and what should happen next.
            </p>
          </div>

          <div className="home-logic__flow">
            <div className="home-logic__line" />
            <div className="home-logic__item">
              <span>01</span>
              <div>
                <strong>A request is made</strong>
                <p>Someone starts a change.</p>
              </div>
            </div>
            <div className="home-logic__item">
              <span>02</span>
              <div>
                <strong>It is checked before anything changes</strong>
                <p>PRIM reviews it before live systems move.</p>
              </div>
            </div>
            <div className="home-logic__item">
              <span>03</span>
              <div>
                <strong>Risky actions are stopped</strong>
                <p>Bad changes are caught early.</p>
              </div>
            </div>
            <div className="home-logic__item">
              <span>04</span>
              <div>
                <strong>Safe actions continue</strong>
                <p>The right change is allowed through.</p>
              </div>
            </div>
            <div className="home-logic__item">
              <span>05</span>
              <div>
                <strong>A clear next step is returned</strong>
                <p>Teams know what to do next.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-cta section">
        <div className="container--content home-cta__band">
          <div className="home-cta__copy">
            <h2>See how PRIM stops bad changes in real workflows.</h2>
            <p>Schedule a demo to see how teams reduce cleanup and handle risk earlier.</p>
          </div>
          <div className="button-row">
            <Link href="/contact" className="button button--primary">
              Schedule a demo
            </Link>
            <Link href="/demo" className="button button--secondary">
              See the platform
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
