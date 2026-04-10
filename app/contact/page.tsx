"use client";

import { useState } from "react";

import { PageHero } from "@/components/page-hero";

export default function ContactPage() {
  const [workEmail, setWorkEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [role, setRole] = useState("");
  const [region, setRegion] = useState("");
  const [details, setDetails] = useState("");

  function handleContinue(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const body = [
      `Work email: ${workEmail || "-"}`,
      `Company name: ${companyName || "-"}`,
      `Role: ${role || "-"}`,
      `Country/Region: ${region || "-"}`,
      "",
      "Workflow or system being evaluated:",
      details || "-",
    ].join("\n");

    window.location.href = `mailto:sales@example.com?subject=${encodeURIComponent("PRIM demo request")}&body=${encodeURIComponent(body)}`;
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Schedule a closer look at PRIM"
        description="Tell us where risky changes happen today, and we’ll show how PRIM would stop them earlier."
        aside={
          <div className="button-row">
            <a href="#sales-intake" className="button button--primary">
              Continue
            </a>
          </div>
        }
      />

      <section className="section">
        <div className="container--content contact-sales">
          <form id="sales-intake" className="sales-form" onSubmit={handleContinue}>
            <div className="sales-form__grid">
              <label className="sales-field">
                <span>Work email</span>
                <input
                  type="email"
                  value={workEmail}
                  onChange={(event) => setWorkEmail(event.target.value)}
                  placeholder="name@company.com"
                  required
                />
              </label>

              <label className="sales-field">
                <span>Company name</span>
                <input
                  type="text"
                  value={companyName}
                  onChange={(event) => setCompanyName(event.target.value)}
                  placeholder="Company"
                  required
                />
              </label>

              <label className="sales-field">
                <span>Role</span>
                <input
                  type="text"
                  value={role}
                  onChange={(event) => setRole(event.target.value)}
                  placeholder="Role"
                  required
                />
              </label>

              <label className="sales-field">
                <span>Country/Region</span>
                <input
                  type="text"
                  value={region}
                  onChange={(event) => setRegion(event.target.value)}
                  placeholder="Country or region"
                  required
                />
              </label>
            </div>

            <label className="sales-field sales-field--full">
              <span>What kind of workflow or system are you evaluating?</span>
              <textarea
                value={details}
                onChange={(event) => setDetails(event.target.value)}
                rows={4}
                placeholder="Optional"
              />
            </label>

            <button type="submit" className="button button--primary">
              Continue
            </button>

            <p className="sales-form__note">We use this information to route you to the right demo conversation.</p>
          </form>

          <div className="sales-note">
            <strong>Prefer a technical review first?</strong>
            <p>If you need a deeper product discussion before booking a demo, contact solutions engineering.</p>
            <a className="contact-link" href="mailto:solutions@example.com?subject=PRIM%20technical%20review">
              Contact solutions engineering
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
