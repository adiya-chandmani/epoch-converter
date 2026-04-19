import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact page for Epoch Converter.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="page-section">
      <div className="container page-copy">
        <h1>Contact</h1>
        <p>
          For partnership, feedback, or correction requests related to Epoch Converter,
          please reach out via your preferred public contact channel when the site is
          deployed.
        </p>
        <h2>What to include</h2>
        <ul>
          <li>The page URL you were viewing</li>
          <li>The timestamp or date example you tested</li>
          <li>Any timezone context that may explain the issue</li>
        </ul>
        <p>
          This project is intentionally lightweight, so the fastest path is usually a
          concise message with a reproducible example.
        </p>
      </div>
    </section>
  );
}
