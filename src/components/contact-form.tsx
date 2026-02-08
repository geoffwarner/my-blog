"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setSubmitting(true);
    // Simulate a short delay
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmitting(false);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (submitted) {
    return (
      <div
        className={cn(
          "rounded-lg border border-warm-200 p-8 text-center",
          "dark:border-dark-border"
        )}
      >
        <p
          className={cn(
            "font-serif text-lg font-medium",
            "text-warm-800 dark:text-dark-text"
          )}
        >
          Thank you for reaching out.
        </p>
        <p className={cn("mt-2 text-sm text-warm-500 dark:text-dark-muted")}>
          I&apos;ll get back to you as soon as I can.
        </p>
      </div>
    );
  }

  const inputClasses = cn(
    "w-full rounded-md border border-warm-300 px-4 py-2.5 text-sm",
    "bg-cream-dark text-warm-800 placeholder:text-warm-400",
    "transition-shadow duration-200",
    "focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20",
    "dark:border-dark-border dark:bg-dark-surface dark:text-dark-text",
    "dark:placeholder:text-dark-muted dark:focus:border-accent dark:focus:ring-accent/20"
  );

  const labelClasses = cn(
    "mb-1.5 block text-sm font-medium",
    "text-warm-700 dark:text-dark-text"
  );

  const errorClasses = "mt-1 text-xs text-red-600 dark:text-red-400";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="name" className={labelClasses}>
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
          className={cn(inputClasses, errors.name && "border-red-400 dark:border-red-400")}
        />
        {errors.name && <p className={errorClasses}>{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className={labelClasses}>
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className={cn(inputClasses, errors.email && "border-red-400 dark:border-red-400")}
        />
        {errors.email && <p className={errorClasses}>{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="message" className={labelClasses}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          placeholder="What's on your mind?"
          className={cn(inputClasses, "resize-y", errors.message && "border-red-400 dark:border-red-400")}
        />
        {errors.message && <p className={errorClasses}>{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className={cn(
          "rounded-md px-6 py-2.5 text-sm font-medium",
          "bg-accent text-white transition-colors",
          "hover:bg-accent-hover",
          "focus:outline-none focus:ring-2 focus:ring-accent/40 focus:ring-offset-2",
          "dark:focus:ring-offset-dark-bg",
          "disabled:cursor-not-allowed disabled:opacity-60"
        )}
      >
        {submitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
