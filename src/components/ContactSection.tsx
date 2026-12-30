"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { contactLinks } from "@/data/siteData";
import SectionHeading from "@/components/SectionHeading";

type ContactForm = {
  [field: string]: string;
  name: string;
  email: string;
  budget: string;
  message: string;
};

const initialForm: ContactForm = { name: "", email: "", budget: "", message: "" };

function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.currentTarget;
    setForm((current) => ({ ...current, [name]: value }));
  };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        type: "error",
        message: "Please fill name, email, and message.",
      });
      return;
    }
    setSubmitting(true);
    const subject = `Portfolio inquiry from ${form.name.trim()}`;
    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Project budget: ${form.budget.trim() || "Not specified"}`,
      "",
      form.message.trim(),
    ].join("\n");
    const mailto = `mailto:${contactLinks[0].value}?${new URLSearchParams({
      subject,
      body,
    })}`;
    window.location.href = mailto;
    setStatus({
      type: "success",
      message: "Your email app should open with your message ready to send.",
    });
    setForm(initialForm);
    setSubmitting(false);
  };

  return (
    <section
      id="contact"
      className="border-t border-white/10 px-6 py-20 sm:px-8 lg:px-14 lg:py-24"
    >
      <SectionHeading
        index="04"
        label="Get in touch"
        title="Let's"
        accent="Build"
      />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-0">
        <div className="border-b border-white/10 pb-10 lg:border-b-0 lg:border-r lg:border-white/10 lg:pr-16">
          <h3 className="font-display text-6xl leading-[0.88] tracking-[0.03em] text-white sm:text-7xl xl:text-8xl">
            START A<br />
            PROJECT
            <br />
            <span className="text-[var(--color-acid)]">TODAY.</span>
          </h3>
          <p className="mt-7 max-w-xl text-sm leading-8 text-white/50 md:text-[0.95rem]">
            Have an idea, product, redesign, or dashboard in mind? I build
            websites and product experiences with attention to both engineering
            and detail.
          </p>
          <div className="mt-10 flex flex-col">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                className="flex items-center gap-4 border-b border-white/10 py-5 transition hover:pl-2"
              >
                <div className="flex h-10 w-10 items-center justify-center border border-white/10 text-xs uppercase text-white/45">
                  {link.label.slice(0, 2)}
                </div>
                <div>
                  <div className="text-[0.54rem] uppercase tracking-[0.28em] text-white/28">
                    {link.label}
                  </div>
                  <div className="text-sm text-white">{link.value}</div>
                </div>
                <div className="ml-auto text-white/20">/</div>
              </a>
            ))}
          </div>
        </div>
        <div className="lg:pl-16">
          <form onSubmit={handleSubmit} className="grid gap-5">
            <label className="grid gap-2">
              <span className="text-[0.58rem] uppercase tracking-[0.3em] text-white/35">
                Your Name
              </span>
              <input
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--color-acid)] focus:bg-[rgba(200,241,53,0.03)]"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-[0.58rem] uppercase tracking-[0.3em] text-white/35">
                Email Address
              </span>
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--color-acid)] focus:bg-[rgba(200,241,53,0.03)]"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-[0.58rem] uppercase tracking-[0.3em] text-white/35">
                Project Budget
              </span>
              <input
                name="budget"
                value={form.budget}
                onChange={handleChange}
                placeholder="$5,000 - $15,000"
                className="w-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--color-acid)] focus:bg-[rgba(200,241,53,0.03)]"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-[0.58rem] uppercase tracking-[0.3em] text-white/35">
                Message
              </span>
              <textarea
                name="message"
                required
                value={form.message}
                onChange={handleChange}
                rows={6}
                placeholder="Tell me about your project..."
                className="w-full resize-y border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--color-acid)] focus:bg-[rgba(200,241,53,0.03)]"
              />
            </label>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center bg-[var(--color-acid)] px-6 py-4 font-display text-2xl tracking-[0.05em] text-[var(--color-ink)] transition hover:-translate-y-0.5 hover:bg-[var(--color-acid-dim)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
            {status.message ? (
              <p
                className={`text-[0.65rem] uppercase tracking-[0.2em] ${status.type === "success" ? "text-emerald-300" : "text-rose-300"}`}
              >
                {status.message}
              </p>
            ) : null}
            <p className="text-xs leading-6 text-white/35">
              Sending opens your email app with the message filled in.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
