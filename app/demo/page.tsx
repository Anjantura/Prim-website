"use client";

import { useMemo, useState } from "react";

import { FinalCta } from "@/components/final-cta";
import { PageHero } from "@/components/page-hero";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "";

type DemoStatus = "idle" | "loading" | "ok" | "error";

type ActionExample = {
  type: string;
  params?: Record<string, unknown>;
};

type ActionSpec = {
  type?: string;
  examples?: ActionExample[];
};

type SchemaResponse = {
  action_specs?: ActionSpec[];
  allowed_actions?: string[];
};

function stringifyJson(value: unknown) {
  return JSON.stringify(value, null, 2);
}

export default function DemoPage() {
  const [goalText, setGoalText] = useState("Review a risky change before it reaches a live system.");
  const [sessionId, setSessionId] = useState("");
  const [schema, setSchema] = useState<SchemaResponse | null>(null);
  const [status, setStatus] = useState<DemoStatus>("idle");
  const [message, setMessage] = useState("Ready to start.");
  const [response, setResponse] = useState("Start the demo to see how PRIM responds.");

  const normalizedBaseUrl = useMemo(() => apiBaseUrl.replace(/\/$/, ""), []);

  const sampleAction = useMemo(() => {
    const specs = Array.isArray(schema?.action_specs) ? schema.action_specs : [];
    for (const spec of specs) {
      const example = Array.isArray(spec.examples) ? spec.examples[0] : null;
      if (example && typeof example.type === "string" && example.type.trim()) {
        return {
          type: example.type,
          params: example.params && typeof example.params === "object" ? example.params : {},
        };
      }
    }
    const fallbackType =
      specs.find((spec) => typeof spec.type === "string" && spec.type.trim())?.type ||
      schema?.allowed_actions?.find((name) => typeof name === "string" && name.trim());
    return fallbackType ? { type: fallbackType, params: {} } : null;
  }, [schema]);

  function setError(messageText: string, payload?: unknown) {
    setStatus("error");
    setMessage(messageText);
    if (payload !== undefined) {
      setResponse(stringifyJson(payload));
    }
  }

  async function readJsonResponse(res: Response) {
    const text = await res.text();
    try {
      return text ? JSON.parse(text) : {};
    } catch {
      return { raw: text };
    }
  }

  async function createSession() {
    if (!apiBaseUrl) {
      setError("NEXT_PUBLIC_API_BASE_URL is not configured", {
        error: "NEXT_PUBLIC_API_BASE_URL is not configured",
      });
      return;
    }
    setStatus("loading");
    setMessage("Starting request...");
    try {
      const res = await fetch(`${normalizedBaseUrl}/sessions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ goal_text: goalText }),
      });
      const payload = await readJsonResponse(res);
      setResponse(stringifyJson(payload));
      if (!res.ok) {
        setError("Session creation failed", payload);
        return;
      }
      setSessionId(String((payload as { session_id?: string }).session_id || ""));
      setSchema(null);
      setStatus("ok");
      setMessage("Request started.");
    } catch (error) {
      setError("Session creation failed", {
        error: error instanceof Error ? error.message : "Unknown request failure",
      });
    }
  }

  async function fetchActionSchema() {
    if (!sessionId) {
      setError("Start a request first.");
      return;
    }
    setStatus("loading");
    setMessage("Preparing the change...");
    try {
      const res = await fetch(`${normalizedBaseUrl}/sessions/${sessionId}/action-schema`, {
        method: "GET",
        headers: { Accept: "application/json" },
      });
      const payload = (await readJsonResponse(res)) as SchemaResponse;
      setResponse(stringifyJson(payload));
      if (!res.ok) {
        setError("Action schema request failed", payload);
        return;
      }
      setSchema(payload);
      setStatus("ok");
      setMessage("Change is ready to try.");
    } catch (error) {
      setError("Action schema request failed", {
        error: error instanceof Error ? error.message : "Unknown request failure",
      });
    }
  }

  async function submitSampleAction() {
    if (!sessionId) {
      setError("Start a request first.");
      return;
    }
    if (!sampleAction) {
      setError("Prepare the change first.");
      return;
    }
    setStatus("loading");
    setMessage("Checking the change...");
    try {
      const res = await fetch(`${normalizedBaseUrl}/sessions/${sessionId}/actions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          action: {
            type: sampleAction.type,
            params: sampleAction.params || {},
          },
        }),
      });
      const payload = await readJsonResponse(res);
      setResponse(stringifyJson(payload));
      if (!res.ok) {
        setError("Sample action failed", payload);
        return;
      }
      setStatus("ok");
      setMessage("Result ready.");
    } catch (error) {
      setError("Sample action failed", {
        error: error instanceof Error ? error.message : "Unknown request failure",
      });
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Demo"
        title="See how PRIM stops a bad change before it reaches production."
        description="Create a request, try a change, and watch PRIM block or allow it in real time."
        aside={
          <>
            <strong>What you are seeing</strong>
            <p>A live example of how PRIM responds before state changes reach production.</p>
          </>
        }
      />

      <section className="section">
        <div className="container--content demo-grid">
          <div className="demo-surface">
            <p className="eyebrow">Try a real scenario</p>
            <h2 className="section-title section-title--sm">Start a request and see what happens next.</h2>
            <p className="section-copy">Start a request, try a change, and see whether PRIM blocks it or allows it safely.</p>
            <div className="demo-meta">
              <div>
                <strong>Base URL:</strong> {apiBaseUrl || "not set"}
              </div>
              <div>
                <strong>Request ID:</strong> {sessionId || "not started"}
              </div>
              <div>
                <strong>Status:</strong> {message}
              </div>
            </div>

            <label className="demo-field">
              <span>Scenario</span>
              <textarea value={goalText} onChange={(event) => setGoalText(event.target.value)} rows={4} />
            </label>

            <label className="demo-field">
              <span>Change to try</span>
              <textarea
                readOnly
                rows={6}
                value={sampleAction ? stringifyJson(sampleAction) : "Start the request to prepare a live change."}
              />
            </label>

            <div className="button-row demo-actions">
              <button className="button button--primary" onClick={createSession} disabled={status === "loading"}>
                1. Start request
              </button>
              <button
                className="button button--secondary"
                onClick={fetchActionSchema}
                disabled={status === "loading" || !sessionId}
              >
                2. Try change
              </button>
              <button
                className="button button--secondary"
                onClick={submitSampleAction}
                disabled={status === "loading" || !sessionId || !sampleAction}
              >
                3. See result
              </button>
            </div>
          </div>

          <div className="demo-surface demo-surface--dark">
            <p className="eyebrow">What happens</p>
            <h2 className="section-title section-title--sm">See the result</h2>
            <p className="section-copy">PRIM checks the change before anything goes live.</p>
            <span className={`status status--${status}`}>
              {status === "idle" && "Idle"}
              {status === "loading" && "Loading"}
              {status === "ok" && "Success"}
              {status === "error" && "Error"}
            </span>
            <div className="response-box">
              <pre>{response}</pre>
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
