import { useState } from "react";
import { FiArrowRight, FiArrowUpRight, FiMail, FiPhone } from "react-icons/fi";
import emailjs from "@emailjs/browser";
import { contactContent } from "../content/siteContent";

const { phone } = contactContent;
const links = [
  { name: contactContent.email, url: `mailto:${contactContent.email}`, icon: FiMail },
  { name: phone, url: `tel:${phone.replace(/[^+\d]/g, "")}`, icon: FiPhone },
  ...contactContent.socials,
];

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (event) => {
    const { id, value } = event.target;
    if (status.message) setStatus({ type: "", message: "" });
    setForm((previous) => ({ ...previous, [id]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSending) return;
    setStatus({ type: "", message: "" });

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: "error", message: "Please fill in all fields." });
      return;
    }

    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus({
        type: "error",
        message:
          "Email service is not configured right now. Please use the email address on this page.",
      });
      return;
    }

    try {
      setIsSending(true);

      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          title: "New Contact Message (Portfolio)",
          name: form.name,
          time: new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" }),
          message: form.message,
          email: form.email,
        },
        { publicKey: PUBLIC_KEY },
      );

      setStatus({ type: "success", message: "Message sent successfully." });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus({
        type: "error",
        message: "Failed to send message. Please try again later.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="wrap page">
      <p className="kicker">Contact</p>
      <h1>
        Get in touch<span>.</span>
      </h1>

      <div className="mt-10 grid gap-12 md:mt-16 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-24">
        <address className="not-italic">
          {links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target={link.url.startsWith("https:") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex items-center gap-3 border-b border-zinc-200 py-4 text-base hover:text-[#b33b00] lg:text-lg"
            >
              <link.icon aria-hidden="true" className="shrink-0 text-xl" />
              <span className="flex-1 wrap-anywhere">{link.name}</span>
              <FiArrowUpRight aria-hidden="true" className="shrink-0 text-xl text-(--orange)" />
            </a>
          ))}
        </address>

        <form onSubmit={handleSubmit} aria-label="Send a message">
          <fieldset disabled={isSending} className="grid min-w-0 gap-6 lg:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold">
              Name
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                required
                className="min-w-0 rounded-xl border border-zinc-400 px-4 py-3 text-base font-normal focus:border-orange-600"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Email
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                required
                className="min-w-0 rounded-xl border border-zinc-400 px-4 py-3 text-base font-normal focus:border-orange-600"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold lg:col-span-2">
              Message
              <textarea
                id="message"
                name="message"
                rows={6}
                value={form.message}
                onChange={handleChange}
                required
                className="min-w-0 resize-y rounded-xl border border-zinc-400 px-4 py-3 text-base font-normal focus:border-orange-600"
              />
            </label>
          </fieldset>

          <button type="submit" disabled={isSending} className="primary disabled:opacity-60">
            {isSending ? "Sending…" : "Send message"} <FiArrowRight aria-hidden="true" />
          </button>
          <p
            role="status"
            className={`mt-4 text-sm empty:hidden ${status.type === "error" ? "text-red-800" : "text-emerald-800"}`}
          >
            {status.message}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
