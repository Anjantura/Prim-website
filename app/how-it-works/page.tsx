import { FinalCta } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="How PRIM handles a change."
        description="PRIM checks a request before anything changes, stops risky actions, and returns a clear next step."
        aside={
          <>
            <strong>What changes</strong>
            <p>Problems are caught before they turn into cleanup.</p>
          </>
        }
      />

      <section className="section">
        <div className="container--content section-stack">
          <div className="section-intro">
            <p className="eyebrow">The model</p>
            <h2 className="section-title section-title--sm">A simple flow anyone can follow.</h2>
          </div>
          <div className="three-col">
            <div className="light-panel">
              <h3>Start a request</h3>
              <p>A change is requested.</p>
            </div>
            <div className="light-panel">
              <h3>Check if it is safe</h3>
              <p>PRIM reviews it before anything changes.</p>
            </div>
            <div className="light-panel">
              <h3>Block or allow it</h3>
              <p>Risky actions stop. Safe ones continue.</p>
            </div>
          </div>
          <div className="split-layout split-layout--tight">
            <div>
              <p className="eyebrow">What changes</p>
              <h2 className="section-title section-title--sm">The outcome becomes much clearer.</h2>
            </div>
            <div className="consequence-list">
              <div className="consequence-item">
                <strong>Problems are caught earlier</strong>
                <p>Bad changes stop before they create more work.</p>
              </div>
              <div className="consequence-item">
                <strong>Teams know what happened</strong>
                <p>The response is clear instead of confusing.</p>
              </div>
              <div className="consequence-item">
                <strong>Recovery is simpler</strong>
                <p>People get a next step instead of guessing.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCta
        title="Walk through a real example."
        description="Book a demo to see how PRIM stops risky changes before they cause cleanup."
      />
    </>
  );
}
