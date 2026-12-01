import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Send } from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";
import { SiteLayout } from "@/components/SiteLayout";
import { trpc } from "@/lib/trpc";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const sendMessage = trpc.contact.send.useMutation({
    onSuccess: () => {
      setForm({ name: "", email: "", phone: "", message: "" });
      toast("Message routed safely. The signal has been received.");
    },
    onError: error => toast.error(error.message || "The signal could not be routed. Try again."),
  });
  const update = (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(current => ({ ...current, [field]: event.target.value }));

  return (
    <SiteLayout>
      <main className="inner-page contact-page">
        <p className="eyebrow copper">THE DOOR IS OPEN / THE SYSTEM IS ROUTED</p>
        <h1>Bring a question, a source, or a correction.</h1>
        <p className="contact-lede">Send a private message through the RMHH signal channel. Your phone number and Matthew’s direct email address are not published or displayed here.</p>
        <div className="contact-card">
          <form
            className="rmhh-contact-form"
            onSubmit={event => {
              event.preventDefault();
              sendMessage.mutate({ name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(), message: form.message.trim() });
            }}
          >
            <Send size={21} />
            <h2>Private signal channel</h2>
            <p>Your reply address is used only to route a response through the protected owner-notification channel.</p>
            <input required maxLength={120} placeholder="Your name" value={form.name} onChange={update("name")} />
            <input required type="email" maxLength={320} placeholder="Your reply email" value={form.email} onChange={update("email")} />
            <input required type="tel" maxLength={40} placeholder="Your phone number" value={form.phone} onChange={update("phone")} />
            <textarea required maxLength={5000} rows={7} placeholder="Your message (500 words maximum)" value={form.message} onChange={update("message")} />
            <button type="submit" disabled={sendMessage.isPending} className="button button-dark">
              {sendMessage.isPending ? "Routing…" : "Route the message"} <ArrowUpRight size={15} />
            </button>
          </form>
          <div>
            <Send size={21} />
            <h2>What belongs here</h2>
            <p>Questions about the memoirs, the House, source boundaries, Cleopatra, the public archive, or how to keep AI output from becoming historical fact.</p>
            <p className="rmhh-contact-note">This channel is not emergency care, clinical diagnosis, legal advice, or a promise of immediate response.</p>
          </div>
        </div>
        <Link className="text-link" href="/"><ArrowLeft size={15} /> Back to the front line</Link>
      </main>
    </SiteLayout>
  );
}
