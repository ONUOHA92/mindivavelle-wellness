"use client";
import { useState } from "react";

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

const fields = [
  { name: "first_name", label: "First Name", type: "text", auto: "given-name" },
  { name: "last_name", label: "Last Name", type: "text", auto: "family-name" },
  { name: "email", label: "Email", type: "email", auto: "email" },
  { name: "phone", label: "Phone", type: "tel", auto: "tel" },
];

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setErrorMessage("");

    if (!ACCESS_KEY) {
      setStatus("configuration-error");
      return;
    }

    setStatus("sending");

    const data = new FormData(form);
    data.append("access_key", ACCESS_KEY);
    data.append("subject", "New message from your website");

    try {
      const res = await fetch("https://splitforms.com/api/submit", {
        method: "POST",
        body: data,
      });
      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(
          result.message || "The form service rejected the submission.",
        );
      }
      form.reset();
      setStatus("sent");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "An unexpected error occurred while sending the message.",
      );
      setStatus("error");
    }
  }

  return (
    <section className="cf">
      <style>{`
        .cf { max-width: 848px; margin: 0 auto; padding: 48px 20px; color: #1b2f3a; }
        .cf h2 { font-size: 2.5rem; margin: 0 0 16px; font-family: Lora, Georgia, serif; }
        .cf p { line-height: 1.7; }
        .cf form { background: #fff; border: 1px solid #f0e6c8; border-radius: 24px; padding: 30px; display: grid; gap: 24px; }
        .cf label { display: grid; gap: 10px; font-weight: 600; }
        .cf input, .cf select, .cf textarea { width: 100%; box-sizing: border-box; padding: 14px; font: inherit; font-weight: 400; border: 1px solid #d1d5db; border-radius: 8px; background: #fff; color: inherit; }
        .cf button { padding: 16px; border: 0; border-radius: 999px; background: #214755; color: #fff; font: inherit; font-weight: 600; cursor: pointer; }
        .cf button:disabled { opacity: 0.6; }
      `}</style>

      <h2>Send Us a Message</h2>
      <p>
        Have a question before you book? Send us a message and we&apos;ll get back
        to you. Please leave out medical or other sensitive personal details.
      </p>

      <form onSubmit={handleSubmit}>
        {fields.map((f) => (
          <label key={f.name}>
            {f.label} *
            <input name={f.name} type={f.type} autoComplete={f.auto} placeholder={f.label} required />
          </label>
        ))}

        <label>
          Preferred language *
          <select name="preferred_language" defaultValue="" required>
            <option value="" disabled>Select an option</option>
            <option>English</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </label>

        <label>
          Message *
          <textarea name="message" rows={5} placeholder="Message" required />
        </label>

        {/* Hidden spam trap */}
        <input type="checkbox" name="botcheck" tabIndex={-1} style={{ display: "none" }} />

        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>

        <div role="status">
          {status === "sent" && "Message sent. We’ll get back to you."}
          {status === "configuration-error" &&
            "The contact form is not configured yet. Please call or email the practice."}
          {status === "error" &&
            `Your message didn’t send: ${errorMessage} Please try again or contact the practice directly.`}
        </div>
      </form>
    </section>
  );
}
