import { useState } from "react";
import { ArrowLeft, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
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
        <Mail size={22} />
        <p className="rmhh-reading-eyebrow">RMHH / PRIVATE CONTACT</p>
        <h1 id="contact-title">The door is open.</h1>
        <p>Send a message here. Your contact details stay in the private notification path and are not published on the page.</p>
        <form className="rmhh-private-contact-form" onSubmit={event => { event.preventDefault(); sendMessage.mutate({ name: form.name.trim(), email: form.email.trim(), message: form.message.trim() }); }}>
          <input required maxLength={120} placeholder="Your name" value={form.name} onChange={update("name")} />
          <input required type="email" maxLength={320} placeholder="Your reply email" value={form.email} onChange={update("email")} />
          <textarea required maxLength={4000} rows={7} placeholder="Your message" value={form.message} onChange={update("message")} />
          <button type="submit" disabled={sendMessage.isPending} className="rmhh-private-contact-submit"><Send size={16} /> {sendMessage.isPending ? "Sending…" : "Send privately"}</button>
        </form>
      </section>
      <footer className="rmhh-contact-footer">
        <Link className="rmhh-reading-back" href="/thread-builder" aria-label="ThreadBuilder"><ArrowLeft size={16} /> ThreadBuilder</Link>
      </footer>
    </main>
  );
}
