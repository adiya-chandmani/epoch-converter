import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for the Epoch Converter website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="page-section">
      <div className="container page-copy">
        <h1>Privacy Policy</h1>
        <p>
          Epoch Converter is built to be privacy-friendly. The conversion logic runs in
          your browser, and we do not ask for account creation or personal details to use
          the core tool.
        </p>
        <h2>Information we collect</h2>
        <p>
          We may collect basic, non-personal analytics in the future to understand site
          performance and improve content. We do not intentionally collect sensitive
          personal data through the converter itself.
        </p>
        <h2>Cookies and advertising</h2>
        <p>
          This site does not currently run ads. If advertising or analytics are added
          later, this page will be updated before those services are enabled.
        </p>
        <h2>Contact</h2>
        <p>
          If you have a privacy question, use the contact page and include enough detail
          for a response.
        </p>
      </div>
    </section>
  );
}
