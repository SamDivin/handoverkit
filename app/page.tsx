"use client";
import { useEffect, useState } from "react";
import { Download } from "./ui";
const pages = [
  ["catalog", "API catalog"],
  ["adr", "Architecture decision"],
  ["threat", "Threat model"],
  ["runbook", "Operations"],
] as const;
export default function Page() {
  const [ready, setReady] = useState<any>(null),
    [schema, setSchema] = useState<any>(null),
    [tab, setTab] = useState("catalog"),
    [doc, setDoc] = useState("Loading generated documentation…"),
    [health, setHealth] = useState(""),
    [notice, setNotice] = useState("");
  useEffect(() => {
    void fetch("/apps/handoverkit/api/readiness")
      .then((r) => r.json())
      .then(setReady)
      .catch(() => setNotice("Readiness evidence could not be loaded."));
    void fetch("/apps/handoverkit/api/openapi.json")
      .then((r) => r.json())
      .then(setSchema);
  }, []);
  useEffect(() => {
    setDoc("Loading document…");
    void fetch("/apps/handoverkit/api/documents/" + tab)
      .then(async (r) => {
        if (!r.ok) throw Error("Document unavailable");
        return r.text();
      })
      .then(setDoc)
      .catch((e) => setDoc(e.message));
  }, [tab]);
  const elapsed = ready?.report?.elapsed_seconds;
  return (
    <>
      <a href="#main" className="skip">
        Skip to handover workspace
      </a>
      <header className="bar">
        <a className="wordmark" href="/apps/handoverkit/">
          <span className="logo">↗</span>HandoverKit
          <span className="tag">Knowledge that runs</span>
        </a>
        <nav className="standalone-bar" aria-label="Page navigation">
          <a href="#onboarding">Start here</a>
          <a href="#documents">The engineering record</a>
        </nav>
      </header>
      <main className="workspace" id="main">
        <div className="workspace-label">
          <span>SAM DIVIN / ENGINEERING CONTINUITY</span>
          <span>
            EXECUTABLE DOCUMENTATION <i />
          </span>
        </div>
        <div className="hero-row">
          <div>
            <p className="eyebrow">
              THE NEXT ENGINEER SHOULD NOT NEED YOUR MEMORY
            </p>
            <h1>
              Leave the system.
              <br />
              Not a mystery.
            </h1>
            <p className="lead">
              A measured setup path. Contracts generated from the running
              source. Decisions and threats written where the next engineer can
              find them.
            </p>
          </div>
          <div className="hero-side">
            <span className="badge">CONTRACTS / RUNBOOKS / VERIFICATION</span>
            <p style={{ marginTop: 14 }}>
              A working reference repository, not a folder of untested
              templates. Clean-directory timing and container acceptance are
              reported separately.
            </p>
          </div>
        </div>
        <div className="stats">
          {[
            [
              "Clean onboarding",
              elapsed !== undefined ? Math.round(elapsed) + "s" : "—",
              "Measured scripted host run",
            ],
            [
              "Executable API contracts",
              schema
                ? Object.values(schema.paths).reduce(
                    (n: number, v: any) => n + Object.keys(v).length,
                    0,
                  )
                : "—",
              "Source → runtime → OpenAPI",
            ],
            ["Setup entry point", "01", "README and measured script agree"],
            [
              "Container status",
              "OPEN",
              "Manifest supplied, Docker not executed",
            ],
          ].map(([label, value, copy]) => (
            <div className="stat" key={String(label)}>
              <span>{label}</span>
              <strong>{value}</strong>
              <small>{copy}</small>
            </div>
          ))}
        </div>
        {notice && (
          <p className="notice" role="status">
            {notice}
          </p>
        )}
        <div className="flow" aria-label="Onboarding stages">
          <span>01 / Install</span>
          <b>→</b>
          <span>02 / Verify contracts + security</span>
          <b>→</b>
          <span>03 / Build + seed</span>
          <b>→</b>
          <span>04 / Exercise real HTTP</span>
        </div>
        <div className="grid">
          <div>
            <section className="card" id="onboarding">
              <p className="eyebrow">THE SHORTEST HONEST PATH</p>
              <h2>
                One command.
                <br />
                No missing chapter.
              </h2>
              <div className="code">npm run onboard</div>
              <p className="section-note">
                Installs locked dependencies, checks types/generated docs, runs
                unit/security tests, builds the web export, seeds fixtures and
                probes a real bound HTTP server.
              </p>
              <button
                className="primary"
                onClick={() => {
                  void navigator.clipboard
                    .writeText("npm run onboard")
                    .then(() => setNotice("Onboarding command copied."))
                    .catch(() =>
                      setNotice(
                        "Run npm run onboard from the repository root.",
                      ),
                    );
                }}
              >
                Copy onboarding command ↗
              </button>
              <p className="section-note">
                Requires Node 22 recommended, npm and network access to package
                registries. No database credentials or external API account
                required for the reference fixture.
              </p>
            </section>
            <section className="card">
              <p className="eyebrow">TRY THE RUNNING CONTRACT</p>
              <h3>Documentation, with a pulse.</h3>
              <div className="code">GET /api/health</div>
              <button
                className="primary"
                onClick={() => {
                  void fetch("/apps/handoverkit/api/health")
                    .then(async (r) => {
                      const value = await r.json();
                      setHealth(
                        JSON.stringify({ status: r.status, ...value }, null, 2),
                      );
                    })
                    .catch(() => setHealth("Request failed"));
                }}
              >
                Check the live reference API ↗
              </button>
              {health && (
                <pre className="doc-view" role="status">
                  {health}
                </pre>
              )}
              <p className="section-note">
                Protected reference routes use an opaque development bearer
                token generated locally by the seed command. No secret is
                exposed in this page or the downloadable API specification.
              </p>
            </section>
            <section className="card evidence">
              <p className="eyebrow">A MEASUREMENT, NOT A PROMISE</p>
              <h3>
                What “under ten minutes”
                <br />
                means here.
              </h3>
              <p>
                {ready?.report
                  ? "The clean-directory script passed in " +
                    Math.round(ready.report.elapsed_seconds) +
                    " seconds. It used no ancestor node_modules or prebuilt export. Package registry/cache conditions are recorded in the evidence."
                  : "A clean-directory timing run has not yet been recorded."}
              </p>
              <p>
                This is a scripted local-host run, not a fresh human onboarding
                study or Docker benchmark. Those acceptance boundaries remain
                explicit.
              </p>
              {ready?.report && (
                <Download
                  value={ready.report}
                  name="handover-clean-onboarding.json"
                  label="Export timing evidence"
                />
              )}
            </section>
          </div>
          <section className="card" id="documents">
            <div className="card-head">
              <div>
                <p className="eyebrow">THE ENGINEERING RECORD</p>
                <h2>
                  Nothing important
                  <br />
                  lives only in someone's head.
                </h2>
              </div>
              {schema && (
                <Download
                  value={schema}
                  name="handoverkit-openapi.json"
                  label="Export OpenAPI"
                />
              )}
            </div>
            <div
              className="tabs"
              role="tablist"
              aria-label="Engineering documents"
            >
              {pages.map(([key, label]) => (
                <button
                  key={key}
                  role="tab"
                  aria-selected={tab === key}
                  aria-controls="document-panel"
                  onClick={() => setTab(key)}
                >
                  {label}
                </button>
              ))}
            </div>
            <pre
              id="document-panel"
              role="tabpanel"
              aria-label={pages.find((p) => p[0] === tab)?.[1]}
              className="doc-view"
            >
              {doc}
            </pre>
            <p className="section-note">
              The API catalog and OpenAPI 3.1 schema are generated from the same
              definitions used to validate live requests and responses. CI
              checks committed artifacts for drift. CI definitions are supplied;
              remote workflow success is not claimed.
            </p>
          </section>
        </div>
      </main>
      <footer>
        <span>HANDOVERKIT / SAM DIVIN</span>
        <span>Make the decisions inspectable. Make the setup repeatable.</span>
      </footer>
    </>
  );
}
