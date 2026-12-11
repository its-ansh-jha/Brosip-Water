import { useEffect } from "react";
import { Link } from "wouter";

const email = "contact@brosip.in";
const privacyEmail = `mailto:${email}?subject=Privacy%20request`;

export default function Privacy() {
  useEffect(() => {
    const originalTitle = document.title;
    document.title = "Privacy notice | Brosip";
    const target = window.location.hash === "#privacy-rights" ? "privacy-rights" : "privacy-title";
    document.getElementById(target)?.focus();
    return () => { document.title = originalTitle; };
  }, []);

  return (
    <main className="mx-auto max-w-3xl space-y-8 px-6 py-16 text-foreground">
      <div className="flex flex-wrap items-center gap-4"><Link className="underline" href="/">Back to Brosip</Link><button type="button" className="site-privacy-link" data-cookie-preferences>Cookie settings</button></div>
      <header>
        <h1 id="privacy-title" tabIndex={-1} className="text-4xl font-display font-bold">Privacy notice</h1>
        <p className="mt-2 text-muted-foreground">Brosip Water · Updated 10 December 2026</p>
      </header>
      <section>
        <h2 className="mb-3 text-2xl font-bold">Enquiries and orders</h2>
        <p>We use the name, email, optional phone number and message you submit to respond to an enquiry, or to discuss the products, supply or delivery you asked about. Formspree delivers the contact form to us. If you write or call directly, we use the details you provide to reply. Share only information needed for your request.</p>
      </section>
      <section>
        <h2 className="mb-3 text-2xl font-bold">Visiting the website</h2>
        <p>Our hosting provider processes technical information, such as your IP address and request details, to deliver and protect the site. The site requests fonts from Google. If you follow an external link, that service handles your activity under its own privacy terms.</p>
      </section>
      <section>
        <h2 className="mb-3 text-2xl font-bold">Retention</h2>
        <p>We keep contact records while handling your enquiry or order. We may keep relevant records longer where needed for legal, accounting, security or dispute-resolution purposes.</p>
      </section>
      <section id="privacy-rights" tabIndex={-1} className="space-y-3">
        <h2 className="text-2xl font-bold">Privacy requests and complaints</h2>
        <div data-privacy-language>
          <div data-privacy-copy="en"><p>Email <a className="underline" href={privacyEmail}>{email}</a> to withdraw consent, ask for access, correction, completion, updating or erasure, make a nomination as provided by law, or raise a grievance. Tell us which email or phone you used and what you need. We may ask you to verify your identity. We aim to respond promptly and within 90 days.</p>
          <p>If your concern remains unresolved after using our grievance process, you may complain to the Data Protection Board of India when its complaint process is available. See <a className="underline" href="https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa">MeitY’s official notices</a> for updates.</p></div>
          <div data-privacy-copy="hi" lang="hi" hidden><p>सहमति वापस लेने, डेटा देखने, सुधारने, पूरा करने, अपडेट करने या मिटाने, किसी को नामित करने या शिकायत के लिए <a className="underline" href={privacyEmail}>{email}</a> पर लिखें। संपर्क में इस्तेमाल किया गया ईमेल या फ़ोन नंबर और अपना अनुरोध बताएं। हम पहचान की पुष्टि कर सकते हैं। हम शिकायत का जवाब जल्द से जल्द और 90 दिनों के भीतर देने का लक्ष्य रखते हैं। समाधान न मिलने पर, शिकायत प्रक्रिया उपलब्ध होने पर भारतीय डेटा संरक्षण बोर्ड से संपर्क करें।</p></div>
          <button type="button" className="site-privacy-link" data-privacy-language-toggle>View in Hindi</button>
        </div>
      </section>
    </main>
  );
}
