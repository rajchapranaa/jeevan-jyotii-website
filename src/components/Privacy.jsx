import { site } from "../data/site.js";

export default function Privacy() {
  return (
    <section className="section" style={{ paddingTop: "8rem" }}>
      <div className="container container--narrow prose">
        <h1>Privacy Policy</h1>
        <p>
          <em>
            Placeholder text. Please have this reviewed and adapted before
            publishing.
          </em>
        </p>
        <h2>Information we collect</h2>
        <p>
          If you contact us by phone, WhatsApp or the enquiry form, we receive
          the details you choose to share, such as your name, phone number, city
          and message.
        </p>
        <h2>How we use it</h2>
        <p>
          We use this information only to respond to your enquiry and to guide
          you about our services. We do not sell or share it for marketing.
        </p>
        <h2>Confidentiality</h2>
        <p>
          We treat every enquiry and patient record as confidential and do not
          contact family members or employers without the patient's written
          consent.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about this policy: {site.email} or {site.phone.display}.
        </p>
      </div>
    </section>
  );
}
