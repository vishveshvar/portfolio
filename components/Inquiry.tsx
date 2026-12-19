"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { profile, services } from "@/data/portfolio";
import { gsap } from "./motion";
import TicketCutSequence, { type TicketCutHandle } from "./TicketCutSequence";
import styles from "./Inquiry.module.css";

type InquiryPhase = "form" | "cutting" | "confirmed";

function ButtonScissors() {
  return (
    <svg
      aria-hidden="true"
      width="1.15em"
      height="1.15em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="6" cy="7" r="3" />
      <circle cx="6" cy="17" r="3" />
      <path d="M8.5 8.5 20 17" />
      <path d="M8.5 15.5 20 7" />
    </svg>
  );
}

export default function Inquiry() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [brief, setBrief] = useState("");
  const [service, setService] = useState<string>(services[0].title);
  const [status, setStatus] = useState("");
  const [phase, setPhase] = useState<InquiryPhase>("form");
  const [confirmData, setConfirmData] = useState<{
    name: string;
    mailtoUrl: string;
    body: string;
  } | null>(null);

  const cutRef = useRef<TicketCutHandle>(null);
  const confirmRef = useRef<HTMLDivElement>(null);
  const address = profile.email;

  useLayoutEffect(() => {
    if (phase !== "confirmed" || !confirmRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(confirmRef.current!.querySelectorAll("[data-reveal]"), {
        y: 16,
        opacity: 0,
        duration: 0.42,
        stagger: 0.06,
        ease: "power3.out",
      });
    }, confirmRef);

    return () => ctx.revert();
  }, [phase]);

  function downloadBrief(text: string) {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    link.download = "project-brief.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    setStatus("Download requested. Nothing was sent.");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (phase !== "form") return;

    const trimmedName = name.trim();
    const trimmedBrief = brief.trim();
    const trimmedEmail = email.trim();
    const body =
      [trimmedName, company.trim(), trimmedEmail, service]
        .filter(Boolean)
        .join("\n") +
      "\n\n" +
      trimmedBrief;

    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    if (!address || submitter?.getAttribute("value") === "download") {
      downloadBrief(body);
      return;
    }

    const mailtoUrl = `mailto:${address}?subject=${encodeURIComponent(
      "Project inquiry — " + service,
    )}&body=${encodeURIComponent(body)}`;

    setStatus("Preparing your ticket…");
    setConfirmData({ name: trimmedName, mailtoUrl, body });

    cutRef.current?.playCut(() => {
      setPhase("confirmed");
      setStatus(
        `Your ticket is ready, ${trimmedName}. Complete your inquiry in your email application.`,
      );
      try {
        window.location.href = mailtoUrl;
      } catch {
        /* Fallback link remains visible inside confirmation view */
      }
    });
  }

  function handleReset() {
    cutRef.current?.reset();
    setPhase("form");
    setConfirmData(null);
    setName("");
    setEmail("");
    setCompany("");
    setBrief("");
    setService(services[0].title);
    setStatus("");
  }

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.formCol}>
        <h2>
          Get your
          <br />
          <em>ticket.</em>
        </h2>

        {phase === "confirmed" && confirmData ? (
          <div
            ref={confirmRef}
            className={styles.confirmation}
            role="status"
            aria-live="polite"
          >
            <span className={`label ${styles.confirmTag}`} data-reveal>
              Ticket separated · Email handoff
            </span>
            <h3 className={styles.confirmHeading} data-reveal>
              Your ticket is ready, {confirmData.name}.
            </h3>
            <p className={styles.confirmBody} data-reveal>
              Complete your inquiry in your email application. If your draft did
              not open automatically, use the button or address below.
            </p>
            <div className={styles.actions} data-reveal>
              <a className="action" href={confirmData.mailtoUrl}>
                Open email app ↗
              </a>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => downloadBrief(confirmData.body)}
              >
                Download brief ↓
              </button>
              <button
                type="button"
                className={styles.resetBtn}
                onClick={handleReset}
              >
                Write another
              </button>
            </div>
            {address && (
              <p className={styles.confirmEmail} data-reveal>
                Direct address: <a href={confirmData.mailtoUrl}>{address}</a>
              </p>
            )}
          </div>
        ) : (
          <form
            onChange={() => {
              if (phase === "form") setStatus("");
            }}
            onSubmit={handleSubmit}
          >
            <label>
              Your name
              <input
                autoComplete="name"
                required
                pattern=".*\S.*"
                maxLength={60}
                value={name}
                disabled={phase === "cutting"}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label>
              Email
              <input
                type="email"
                autoComplete="email"
                name="email"
                required
                maxLength={150}
                value={email}
                disabled={phase === "cutting"}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label>
              Company or brand (optional)
              <input
                autoComplete="organization"
                maxLength={70}
                value={company}
                disabled={phase === "cutting"}
                onChange={(e) => setCompany(e.target.value)}
              />
            </label>
            <fieldset disabled={phase === "cutting"}>
              <legend>Project type</legend>
              {[...services, { id: "other", title: "Something else" }].map(
                ({ id, title }) => (
                  <label key={title}>
                    <input
                      type="radio"
                      id={`inquiry-${id}`}
                      name="service"
                      value={title}
                      checked={service === title}
                      onChange={() => setService(title)}
                    />
                    <span>{title}</span>
                  </label>
                ),
              )}
            </fieldset>
            <label>
              What do you want to build?
              <textarea
                name="brief"
                rows={3}
                required
                maxLength={800}
                value={brief}
                disabled={phase === "cutting"}
                onChange={(e) => {
                  setBrief(e.target.value);
                  e.target.setCustomValidity(
                    e.target.value.trim()
                      ? ""
                      : "Describe the project to continue.",
                  );
                }}
              />
            </label>
            <div className={styles.actions}>
              {address && (
                <button
                  className="action"
                  type="submit"
                  value="send"
                  disabled={phase === "cutting"}
                >
                  <span>
                    {phase === "cutting" ? "Cutting ticket…" : "Tear & Send"}
                  </span>
                  <ButtonScissors />
                </button>
              )}
              <button
                type="submit"
                value="download"
                disabled={phase === "cutting"}
              >
                Download brief ↓
              </button>
            </div>
            <p role="status">
              {status ||
                (address
                  ? "Opens a draft in your email app after tearing your ticket."
                  : "Email inquiries are unavailable.")}
            </p>
            {address && <a href={`mailto:${address}`}>{address}</a>}
          </form>
        )}
      </div>

      <TicketCutSequence
        ref={cutRef}
        name={name}
        company={company}
        service={service}
        locked={phase !== "form"}
      />
    </section>
  );
}
