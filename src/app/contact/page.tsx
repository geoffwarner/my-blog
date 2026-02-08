import type { Metadata } from "next";
import { cn } from "@/lib/utils";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Geoff Warner. Share a thought, push back on something, or just say hello.",
};

export default function ContactPage() {
  return (
    <div className="animate-fade-in">
      <div className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:gap-12">
          {/* Sidebar */}
          <aside className="shrink-0 md:w-48">
            <h1
              className={cn(
                "font-serif text-3xl font-bold tracking-tight",
                "text-warm-900 dark:text-dark-text"
              )}
            >
              Contact
            </h1>
          </aside>

          {/* Main content */}
          <div className="min-w-0 max-w-xl flex-1">
            <p className="mb-8 text-sm leading-relaxed text-warm-600 dark:text-dark-muted">
              Whether you want to share a thought, push back on something I wrote,
              or just say hello — I&apos;d love to hear from you.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
