import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "../lib/trpc";

const wordCount = (value: string) => value.trim() ? value.trim().split(/\s+/).length : 0;

export default function ReadingContactPage() {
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
  const words = wordCount(form.message);

  return (
    <main className="rmhh-contact-room">
      <div className="rmhh-room-aurora" aria-hidden="true" />
      <div className="rmhh-contact-inner">
        <p className="rmhh-flow-kicker"><Mail size={15} /> Final room · private signal</p>
        <h1>Contact</h1>
        <p className="rmhh-contact-room-lede">If the story brought you here, leave a clear signal. Your message is routed privately; no direct phone number or email address is displayed on the site.</p>
        <form className="rmhh-reading-contact-form" onSubmit={event => {
          event.preventDefault();
          sendMessage.mutate({ name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(), message: form.message.trim() });
        }}>
          <div className="rmhh-contact-field-grid">
            <label><span>Your name</span><input required maxLength={120} value={form.name} onChange={update("name")} autoComplete="name" /></label>
            <label><span>Email address</span><input required type="email" maxLength={320} value={form.email} onChange={update("email")} autoComplete="email" /></label>
            <label><span>Phone number</span><input required type="tel" maxLength={40} value={form.phone} onChange={update("phone")} autoComplete="tel" /></label>
          </div>
          <label><span>Message <b>{words} / 500 words</b></span><textarea required rows={10} value={form.message} onChange={event => {
            if (wordCount(event.target.value) <= 500) update("message")(event);
          }} /></label>
          <div className="rmhh-contact-submit-row">
            <p>Your contact details are used only for the private routed response.</p>
            <button type="submit" disabled={sendMessage.isPending || words === 0}><Send size={16} /> {sendMessage.isPending ? "Routing…" : "Send the signal"}</button>
          </div>
        </form>
      </div>
    </main>
  );
}
