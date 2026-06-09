"use client";

import { ArrowRight, Mail } from "lucide-react";
import { FormEvent, useState } from "react";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Replace this placeholder with Formspree, Resend, EmailJS, or a custom API request.
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <section id="contact" className="section bg-[#101418] text-white">
      <div className="shell grid gap-14 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <span className="eyebrow !text-[#9cb9ff]">General Inquiries</span>
          <h2 className="section-title">Contact Muted LLC.</h2>
          <p className="mt-6 max-w-[500px] text-lg leading-8 text-white/60">
            For general inquiries, platform verification, partnerships, or product-related
            questions, contact Muted LLC.
          </p>
          <a
            href="mailto:hello@mutedllc.com"
            className="mt-10 inline-flex items-center gap-3 border-b border-white/30 pb-2 font-semibold hover:border-white"
          >
            <Mail size={18} /> hello@mutedllc.com
          </a>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 bg-white p-6 text-[#101418] sm:p-9">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold">
              Name
              <input required name="name" className="h-12 border border-[#cdd2d6] px-4 outline-none focus:border-[#2457d6]" />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Email
              <input required type="email" name="email" className="h-12 border border-[#cdd2d6] px-4 outline-none focus:border-[#2457d6]" />
            </label>
          </div>
          <label className="grid gap-2 text-sm font-semibold">
            Reason for Contact
            <select required name="reason" defaultValue="" className="h-12 border border-[#cdd2d6] bg-white px-4 outline-none focus:border-[#2457d6]">
              <option value="" disabled>Select a reason</option>
              <option>General Inquiry</option>
              <option>Platform / Account Verification</option>
              <option>Partnership</option>
              <option>Product Question</option>
              <option>Other</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Message
            <textarea required name="message" rows={5} className="resize-y border border-[#cdd2d6] p-4 outline-none focus:border-[#2457d6]" />
          </label>
          <button type="submit" className="inline-flex h-13 w-full items-center justify-center gap-3 bg-[#2457d6] px-6 font-semibold text-white transition hover:bg-[#1b46b3] sm:w-fit">
            Send Message <ArrowRight size={18} />
          </button>
          {submitted && (
            <p role="status" className="m-0 border-l-4 border-[#68b8a5] bg-[#e6f5f1] p-4 text-sm text-[#225c4e]">
              Thanks — your message has been prepared. We&apos;ll get back to you soon.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
