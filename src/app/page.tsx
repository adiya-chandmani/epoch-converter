import Link from "next/link";
import { EpochConverter } from "@/components/EpochConverter";

const benefits = [
  {
    title: "Instant Unix timestamp conversion",
    description:
      "Convert epoch seconds or milliseconds to local time, UTC, and ISO 8601 in one view.",
  },
  {
    title: "Date to epoch in seconds or milliseconds",
    description:
      "Pick a date and time, then copy the exact Unix timestamp you need for APIs, logs, or analytics.",
  },
  {
    title: "Fast, simple, and privacy-friendly",
    description:
      "All conversion happens in the browser, so you can use the tool without sending data anywhere.",
  },
];

const useCases = [
  "Debug API payloads and webhook timestamps",
  "Convert server logs into readable dates",
  "Generate Unix timestamps for SQL queries or scripts",
  "Check milliseconds vs seconds errors quickly",
  "Normalize dates for QA, analytics, and automation workflows",
  "Compare local time, UTC, and ISO output side by side",
];

const faqs = [
  {
    question: "What is an epoch or Unix timestamp?",
    answer:
      "A Unix timestamp is the number of seconds or milliseconds that have passed since January 1, 1970 UTC. Developers use it to store and compare time values in systems, APIs, and databases.",
  },
  {
    question: "Why does my converted date look wrong?",
    answer:
      "The most common issue is mixing up seconds and milliseconds. If your result looks thousands of years off, switch the unit and the date should correct itself.",
  },
  {
    question: "Does this epoch converter work with local timezones?",
    answer:
      "Yes. The tool shows a local-time version for your device plus UTC and ISO 8601 so you can compare outputs without guessing.",
  },
  {
    question: "Can I use this for JavaScript timestamps?",
    answer:
      "Yes. JavaScript Date values often use milliseconds, so the milliseconds mode is useful when checking front-end logs, browser events, or analytics data.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="page-section">
        <div className="container hero">
          <div className="hero-copy">
            <span className="eyebrow">Free online Unix timestamp converter</span>
            <h1>Convert epoch time to human dates, and dates back to Unix time.</h1>
            <p>
              Epoch Converter helps you turn Unix timestamps into readable local time,
              UTC, and ISO strings in seconds or milliseconds. It is built for
              developers, analysts, QA teams, and anyone debugging time-based data.
            </p>
            <div className="cta-row">
              <Link href="#converter" className="link-button primary">
                Open the converter
              </Link>
              <Link href="/about" className="link-button secondary">
                Learn how it works
              </Link>
            </div>
            <ul className="hero-points">
              {useCases.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div id="converter">
            <EpochConverter />
          </div>
        </div>
      </section>

      <section className="page-section compact">
        <div className="container">
          <div className="section-head">
            <h2>Why people search for an epoch converter</h2>
            <p>
              Time values are easy to break. A quick converter removes guesswork when a
              timestamp is unreadable, in the wrong unit, or missing timezone context.
            </p>
          </div>
          <div className="card-grid">
            {benefits.map((benefit) => (
              <article key={benefit.title} className="card">
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section compact">
        <div className="container">
          <div className="section-head">
            <h2>Common uses for Unix timestamp conversion</h2>
            <p>
              This microtool is designed for practical day-to-day work, not bloated
              dashboards. Open it, paste a value, get the answer, move on.
            </p>
          </div>
          <div className="info-grid">
            <article className="tool-card">
              <h3>Developers and API debugging</h3>
              <ul className="card-list">
                <li>Inspect request and response payload timestamps.</li>
                <li>Verify webhook events happened in the expected order.</li>
                <li>Cross-check JavaScript milliseconds against backend seconds.</li>
              </ul>
            </article>
            <article className="tool-card">
              <h3>Data and analytics work</h3>
              <ul className="card-list">
                <li>Translate exported logs into readable reporting dates.</li>
                <li>Spot timezone drift before dashboards go live.</li>
                <li>Prepare timestamps for spreadsheets or SQL filters.</li>
              </ul>
            </article>
            <article className="tool-card">
              <h3>QA and operations</h3>
              <ul className="card-list">
                <li>Check release, incident, and monitoring timestamps quickly.</li>
                <li>Confirm scheduled jobs ran when expected.</li>
                <li>Compare system output across timezones with less friction.</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="page-section compact">
        <div className="container">
          <div className="section-head">
            <h2>Frequently asked questions</h2>
            <p>
              These are the things people usually need right before they search for an
              epoch to date converter or a date to timestamp tool.
            </p>
          </div>
          <div className="faq-grid">
            {faqs.map((faq) => (
              <article className="faq-item" key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section compact">
        <div className="container">
          <div className="notice">
            <h2>Need a clean timestamp fast?</h2>
            <p>
              Bookmark this page for the next time a Unix timestamp shows up in an API,
              console log, spreadsheet, or database row.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
