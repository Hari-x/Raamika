'use client';

import { Button } from '@/components/ui/button';
import { Check } from '@phosphor-icons/react';
import { useState } from 'react';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-start justify-center border border-[#e4e4e4] bg-[#faf7f5] p-8 sm:p-10">
        <div className="flex size-10 items-center justify-center bg-[#6c4f44] text-white">
          <Check size={20} />
        </div>
        <h2 className="mt-5 font-gayathri text-[28px] leading-tight text-[#252525]">
          Thank you for reaching out
        </h2>
        <p className="mt-2 text-[14px] leading-relaxed text-[#797979]">
          Our client concierge will respond within 24 hours. For urgent bridal
          or order inquiries, you can also reach us on WhatsApp or call 1800 123
          0045.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setSubmitted(false)}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 border border-[#f2f2f2] bg-white p-7 sm:p-10"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#797979]"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ananya Nair"
            className="mt-2 h-[44px] w-full border border-[#e4e4e4] px-3.5 text-[14px] text-[#252525] placeholder:text-[#a2a2a2] focus:border-[#6c4f44] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#797979]"
          >
            Email or Phone
          </label>
          <input
            id="contact-email"
            type="text"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ananya@email.com"
            className="mt-2 h-[44px] w-full border border-[#e4e4e4] px-3.5 text-[14px] text-[#252525] placeholder:text-[#a2a2a2] focus:border-[#6c4f44] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#797979]"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Saree inquiry, bridal styling, or order support"
          className="mt-2 h-[44px] w-full border border-[#e4e4e4] px-3.5 text-[14px] text-[#252525] placeholder:text-[#a2a2a2] focus:border-[#6c4f44] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[11px] font-semibold uppercase tracking-[1.2px] text-[#797979]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can assist you..."
          className="mt-2 w-full border border-[#e4e4e4] p-3.5 text-[14px] text-[#252525] placeholder:text-[#a2a2a2] focus:border-[#6c4f44] focus:outline-none"
        />
      </div>

      <Button type="submit" variant="primary" size="lg" className="mt-2 w-full sm:w-auto sm:self-start">
        Send Message
      </Button>
    </form>
  );
}
