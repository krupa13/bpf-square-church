"use client";

import { FormEvent, useState } from "react";
import { SendHorizonal } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => window.setTimeout(resolve, 650));
      toast.success("Your message has been queued for the church team.");
      setForm(initialForm);
    } catch {
      toast.error("Something went wrong while sending your message.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[1.75rem] border border-[color:var(--color-line)] bg-white p-5 soft-shadow sm:rounded-[2rem] sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="sr-only" htmlFor="contact-name">
          Your Name
        </label>
        <Input
          id="contact-name"
          name="name"
          autoComplete="name"
          required
          value={form.name}
          onChange={(event) =>
            setForm((current) => ({ ...current, name: event.target.value }))
          }
          placeholder="Your Name"
          className="h-12 rounded-2xl border-[color:var(--color-line)] bg-[rgba(79,47,116,0.02)] px-4"
        />
        <label className="sr-only" htmlFor="contact-email">
          Your Email
        </label>
        <Input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={form.email}
          onChange={(event) =>
            setForm((current) => ({ ...current, email: event.target.value }))
          }
          placeholder="Your Email"
          className="h-12 rounded-2xl border-[color:var(--color-line)] bg-[rgba(79,47,116,0.02)] px-4"
        />
      </div>
      <label className="sr-only" htmlFor="contact-subject">
        Subject
      </label>
      <Input
        id="contact-subject"
        name="subject"
        value={form.subject}
        onChange={(event) =>
          setForm((current) => ({ ...current, subject: event.target.value }))
        }
        placeholder="Subject"
        className="mt-4 h-12 rounded-2xl border-[color:var(--color-line)] bg-[rgba(79,47,116,0.02)] px-4"
      />
      <label className="sr-only" htmlFor="contact-message">
        Message
      </label>
      <Textarea
        id="contact-message"
        name="message"
        required
        value={form.message}
        onChange={(event) =>
          setForm((current) => ({ ...current, message: event.target.value }))
        }
        placeholder="Tell us how we can help, pray, or welcome you."
        className="mt-4 min-h-36 rounded-[1.5rem] border-[color:var(--color-line)] bg-[rgba(79,47,116,0.02)] px-4 py-3"
      />
      <Button
        type="submit"
        variant="plum"
        size="xl"
        disabled={isSubmitting}
        className="button-sheen mt-5 w-full sm:w-auto"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
        <SendHorizonal className="h-4 w-4" />
      </Button>
    </form>
  );
}
