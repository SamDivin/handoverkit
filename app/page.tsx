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
