import { FinalCta } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";

export default function ArchitecturePage() {
  return (
    <>
      <PageHero
        eyebrow="Architecture"
        title="Built to keep decisions clear."
        description="PRIM is structured so the system can decide what should happen, what should stop, and what teams should do next."
        aside={
          <>
            <strong>Why it matters</strong>
            <p>Clear decisions are easier to trust.</p>
          </>
        }
      />

      <section className="section">
        <div className="container--content section-stack">
          <div className="section-intro">
            <p className="eyebrow">Core layers</p>
            <h2 className="section-title section-title--sm">Three simple jobs.</h2>
          </div>
          <div className="three-col">
            <div className="light-panel">
              <h3>Decide what should happen</h3>
              <p>PRIM decides if a change should go ahead or stop.</p>
            </div>
            <div className="light-panel">
              <h3>Keep the process clear</h3>
              <p>PRIM keeps each request on a clear path from start to outcome.</p>
            </div>
            <div className="light-panel">
              <h3>Apply the right business rules</h3>
              <p>The system uses the right rules without making the product feel complex.</p>
            </div>
          </div>
          <div className="split-layout">
            <div>
              <p className="eyebrow">Why it matters</p>
              <h2 className="section-title section-title--sm">This is what keeps PRIM dependable.</h2>
              <p className="section-copy">
                When the system has clear responsibilities, teams get cleaner outcomes, safer change, and fewer
                surprises in production.
              </p>
            </div>
            <div className="code-surface">
              <pre>{`Request
  ↓
Check
  ↓
Stop or allow
  ↓
Clear next step`}</pre>
            </div>
          </div>
        </div>
      </section>

      <FinalCta
        title="See how it fits your system."
        description="We can show how PRIM helps teams make safer decisions before live change."
        secondaryHref="/demo"
        secondaryLabel="See the platform"
      />
    </>
  );
}
