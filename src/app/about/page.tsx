import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn what Epoch Converter does and why Unix timestamp conversion matters for developers, QA teams, and analysts.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <section className="page-section">
      <div className="container page-copy">
        <h1>About Epoch Converter</h1>
        <p>
          Epoch Converter is a focused microtool for one job: converting Unix timestamps
          into readable dates, and turning dates back into epoch seconds or milliseconds.
          It is designed for speed, clarity, and accessibility.
        </p>
        <h2>Who this tool is for</h2>
        <ul>
          <li>Developers debugging APIs, logs, and webhook payloads</li>
          <li>Analysts working with exported timestamp data</li>
          <li>QA teams checking event timing and timezone handling</li>
          <li>Anyone who needs a quick date to epoch conversion without extra clutter</li>
        </ul>
        <h2>Why it exists</h2>
        <p>
          Search demand for timestamp conversion is steady because time data is messy.
          Seconds and milliseconds get mixed up, UTC gets confused with local time, and
          teams lose time on simple checks. This site keeps the workflow small and fast.
        </p>
      </div>
    </section>
  );
}
