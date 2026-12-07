import { useState, useSyncExternalStore } from "react";
import { useSearchParams } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiMail, FiPhone } from "react-icons/fi";
import emailjs from "@emailjs/browser";
import { contactContent } from "../content/siteContent";
import { useKorean } from "../lib/locale";

const { phone } = contactContent;
const subscribe = () => () => {};
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
const configured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);
const links = [
  { name: contactContent.email, url: `mailto:${contactContent.email}`, icon: FiMail },
  { name: phone, url: `tel:${phone.replace(/[^+\d]/g, "")}`, icon: FiPhone },
  ...contactContent.socials,
];

const Contact = () => {
  const ko = useKorean();
  const [params] = useSearchParams();
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const canSend = hydrated && configured;
  const access = params.get("access");
  const inquiry = hydrated && ["Solforge", "CalForge"].includes(access)
    ? (ko ? `${access} 저장소 접근 권한을 요청합니다.` : `I’d like to request access to the ${access} repository.`)
    : "";
  const messages = {
    missing: ko ? "모든 항목을 입력해 주세요." : "Please fill in all fields.",
    invalid: ko ? "올바른 이메일 주소를 입력해 주세요." : "Please enter a valid email address.",
    success: ko ? "메시지를 보냈습니다." : "Message sent.",
    failed: ko
      ? "메시지를 보내지 못했습니다. 다시 시도하거나 이메일로 연락해 주세요."
      : "Your message could not be sent. Please try again or email me.",
  };
  const [fields, setFields] = useState({ name: "", email: "" });
  const form = { message: inquiry, ...fields };
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    const { id, value } = event.target;
    if (status) setStatus("");
    setFields((previous) => ({ ...previous, [id]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!canSend || isSending) return;
    setStatus("");

    const missing = ["name", "email", "message"].find((key) => !form[key].trim());
    if (missing) {
      setStatus("missing");
      event.currentTarget.elements[missing].focus();
      return;
    }
    const email = event.currentTarget.elements.email;
    if (!email.validity.valid) {
      setStatus("invalid");
      email.focus();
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

      setStatus("success");
      setFields({ name: "", email: "", message: "" });
    } catch (error) {
      const reason = error?.text ?? error?.message ?? String(error);
      console.error(`EmailJS send failed (${error?.status ?? "client"}): ${reason}`);
      setStatus("failed");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="wrap page">
      <p className="kicker">{ko ? "연락처" : "Contact"}</p>
      <h1>
        {ko ? "연락하기" : "Get in touch"}<span>.</span>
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

        <form method="post" noValidate onSubmit={handleSubmit} aria-label={ko ? "메시지 보내기" : "Send a message"}>
          <fieldset disabled={!hydrated || isSending} className="grid min-w-0 gap-6 lg:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold">
              {ko ? "이름" : "Name"}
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
              {ko ? "이메일" : "Email"}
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
              {ko ? "메시지" : "Message"}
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

          <button type="submit" disabled={!canSend || isSending} className="primary disabled:opacity-60">
            {isSending ? (ko ? "보내는 중…" : "Sending…") : (ko ? "메시지 보내기" : "Send message")}{" "}
            <FiArrowRight aria-hidden="true" />
          </button>
          <p
            role="status"
            className={`mt-4 text-sm empty:hidden ${status === "success" ? "text-emerald-800" : "text-red-800"}`}
          >
            {canSend ? messages[status] : (
              <span className="text-zinc-600">
                {hydrated
                  ? (ko ? "지금은 문의 양식을 사용할 수 없습니다. 이메일로 연락해 주세요." : "This form is unavailable. Please email me.")
                  : (ko ? "문의 양식이 열리지 않으면 이메일로 연락해 주세요." : "If the form is unavailable, email me.")}
              </span>
            )}
            {(!canSend || status === "failed") && (
              <a className="ml-1 text-zinc-600 underline" href={`mailto:${contactContent.email}`}>
                {contactContent.email}
              </a>
            )}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
