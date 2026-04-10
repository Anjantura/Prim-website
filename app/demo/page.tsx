"use client";

import { useState } from "react";

import { FinalCta } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";

type OutcomeTone = "allowed" | "blocked";

const scenarios = [
  {
    label: "Approve a payment",
    tone: "allowed" as OutcomeTone,
    title: "Allowed — change proceeds safely",
    body: "PRIM reviews the payment change and lets it continue because it meets the conditions to move forward.",
  },
  {
    label: "Update account settings",
    tone: "allowed" as OutcomeTone,
    title: "Allowed — change proceeds safely",
    body: "PRIM checks the update before it goes live and returns a clear path to continue safely.",
  },
  {
    label: "Trigger a risky change",
    tone: "blocked" as OutcomeTone,
    title: "Blocked — change stopped before it reaches your system",
    body: "PRIM stops the risky change early, before it turns into cleanup, support work, or downstream issues.",
  },
];

export default function DemoPage() {
  const [selectedScenario, setSelectedScenario] = useState(scenarios[0]);
  const [hasResult, setHasResult] = useState(false);
  const [outcomeTitle, setOutcomeTitle] = useState("Allowed");
  const [outcomeSubtext, setOutcomeSubtext] = useState("This change can proceed safely.");
  const [outcomeBody, setOutcomeBody] = useState(
    "Choose a scenario and click Try it to see how PRIM responds before anything goes live.",
  );
  const [outcomeTone, setOutcomeTone] = useState<OutcomeTone>("allowed");

  function tryScenario() {
    setHasResult(true);
    setOutcomeTitle(selectedScenario.tone === "allowed" ? "Allowed" : "Blocked");
    setOutcomeSubtext(
      selectedScenario.tone === "allowed"
        ? "This change can proceed safely."
        : "This change is stopped before it reaches your system.",
    );
    setOutcomeBody(selectedScenario.body);
    setOutcomeTone(selectedScenario.tone);
  }

  return (
    <>
      <PageHero
        eyebrow="Demo"
        title="See how PRIM stops a bad change before it goes live"
        description="This demo shows how PRIM checks a change, blocks risky actions, and returns a clear next step."
        aside={
          <>
            <strong>What you are seeing</strong>
            <p>A simple example of how PRIM responds before changes reach production.</p>
          </>
        }
      />

      <section className="section">
        <div className="container--content demo-grid">
          <div className="demo-surface">
            <p className="eyebrow">Try a real scenario</p>
            <h2 className="section-title section-title--sm">Choose what you want to test.</h2>
            <p className="section-copy">
              Pick a common scenario and see whether PRIM allows it safely or stops it early.
            </p>

            <div className="scenario-list">
              <span className="scenario-list__label">What are you trying to do?</span>
              <div className="scenario-list__buttons">
                {scenarios.map((scenario) => (
                  <button
                    key={scenario.label}
                    type="button"
                    className={
                      scenario.label === selectedScenario.label
                        ? "scenario-button scenario-button--active"
                        : "scenario-button"
                    }
                    onClick={() => setSelectedScenario(scenario)}
                  >
                    {scenario.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="demo-story">
              <div>
                <strong>Selected scenario</strong>
                <p>{selectedScenario.label}</p>
              </div>
              <div>
                <strong>What PRIM does</strong>
                <p>Checks the change before anything reaches your live system.</p>
              </div>
            </div>

            <div className="button-row demo-actions">
              <button className="button button--primary" onClick={tryScenario}>
                Try it
              </button>
            </div>
          </div>

          <div className={`demo-surface demo-surface--dark demo-result demo-result--${outcomeTone} ${hasResult ? "demo-result--active" : ""}`}>
            <p className="eyebrow">What happens</p>
            <h2 className="section-title section-title--sm demo-result__title">{outcomeTitle}</h2>
            <p className="demo-result__subtext">{outcomeSubtext}</p>
            <div className={`outcome-panel outcome-panel--${outcomeTone}`}>
              <p>{outcomeBody}</p>
            </div>
          </div>
        </div>
      </section>

      <FinalCta
        title="Want the guided walkthrough instead?"
        description="We’ll show how this maps to your real workflow and rollout path."
        secondaryHref="/how-it-works"
        secondaryLabel="See how it works"
      />
    </>
  );
}
