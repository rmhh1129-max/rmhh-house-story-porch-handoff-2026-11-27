import { Mail } from "lucide-react";

export default function Contact() {
  return (
    <main className="rmhh-contact-page">
      <section className="rmhh-contact-card" aria-labelledby="contact-title">
        <Mail size={22} />
        <p className="rmhh-reading-eyebrow">RMHH / CONTACT</p>
        <h1 id="contact-title">The door is open.</h1>
        <p>For questions, corrections, or a conversation about the work:</p>
        <a className="rmhh-contact-email" href="mailto:rmhh1129@gmail.com">rmhh1129@gmail.com</a>
      </section>
    </main>
  );
}
