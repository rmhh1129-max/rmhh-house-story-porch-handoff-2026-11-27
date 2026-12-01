import { useMemo, useState } from "react";
import { ArrowLeft, Send } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";

const MAX_INQUIRY_WORDS = 500;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const inquiryWords = useMemo(() => form.message.trim() ? form.message.trim().split(/\s+/).length : 0, [form.message]);
  const inquiryTooLong = inquiryWords > MAX_INQUIRY_WORDS;
  const sendMessage = trpc.contact.send.useMutation({
    onSuccess: () => {
      setForm({ name: "", email: "", message: "" });
      toast("Message received privately.");
    },
    onError: error => toast.error(error.message || "The message could not be sent. Try again."),
  });
  const update = (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(current => ({ ...current, [field]: event.target.value }));

  return (
    <main className="rmhh-contact-page">
      <header className="rmhh-reading-header">
        <Link className="rmhh-reading-back" href="/thread-builder" aria-label="ThreadBuilder"><ArrowLeft size={16} /> ThreadBuilder</Link>
        <span />
      </header>
      <section className="rmhh-contact-card" aria-labelledby="contact-title">
        <h1 id="contact-title">Contact</h1>
        <form className="rmhh-private-contact-form" onSubmit={event => { event.preventDefault(); sendMessage.mutate({ name: form.name.trim(), email: form.email.trim(), message: form.message.trim() }); }}>
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" required maxLength={120} value={form.name} onChange={update("name")} />
          <label htmlFor="contact-information">Contact information</label>
          <input id="contact-information" required type="email" maxLength={320} placeholder="Email address" value={form.email} onChange={update("email")} />
          <label htmlFor="contact-inquiry">Inquiry</label>
          <textarea id="contact-inquiry" required maxLength={12000} rows={9} value={form.message} onChange={update("message")} />
          <span className={`rmhh-inquiry-count${inquiryTooLong ? " is-too-long" : ""}`}>{inquiryWords}/{MAX_INQUIRY_WORDS} words</span>
          <button type="submit" disabled={sendMessage.isPending || inquiryTooLong} className="rmhh-private-contact-submit"><Send size={16} /> {sendMessage.isPending ? "Sending…" : "Send"}</button>
        </form>
      </section>
      <footer className="rmhh-contact-footer">
        <Link className="rmhh-reading-back" href="/thread-builder" aria-label="ThreadBuilder"><ArrowLeft size={16} /> ThreadBuilder</Link>
      </footer>
    </main>
  );
}
