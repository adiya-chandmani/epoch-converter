import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Epoch Converter website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="page-section">
      <div className="container page-copy">
        <h1>Terms of Use</h1>
        <p>
          By using Epoch Converter, you agree to use the site lawfully and at your own
          discretion. The tool is provided for general informational and productivity
          purposes.
        </p>
        <h2>No warranty</h2>
        <p>
          We aim to provide accurate conversions, but the site is offered on an “as is”
          basis without warranties of any kind. Always validate critical production data
          inside your own systems.
        </p>
        <h2>Acceptable use</h2>
        <p>
          You may use the site for personal or commercial workflows, but you may not
          abuse, disrupt, or attempt to compromise the service.
        </p>
        <h2>Updates</h2>
        <p>
          These terms may change as the site evolves. Continued use after updates means
          you accept the revised terms.
        </p>
      </div>
    </section>
  );
}
