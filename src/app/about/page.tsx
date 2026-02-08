import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Geoff Warner — operations manager, philosophical writer, and explorer of nihilism, meaning, and living fully.",
};

export default function AboutPage() {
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
              About
            </h1>
          </aside>

          {/* Main content */}
          <div className="min-w-0 max-w-2xl flex-1">
            <div className="flex flex-col gap-8 sm:flex-row sm:gap-10">
              <Image
                src="/images/g-warner.jpg"
                alt="Geoff Warner"
                width={220}
                height={224}
                sizes="220px"
                className="shrink-0 rounded-lg object-cover"
                priority
              />

              <div className="space-y-4">
                <p className="text-base leading-relaxed text-warm-700 dark:text-dark-text">
                  By day I manage the operations of a shopping complex — schedules,
                  systems, the choreography of keeping a small world running. By
                  night (and early morning, and lunch breaks), I write.
                </p>
                <p className="text-sm leading-relaxed text-warm-600 dark:text-dark-muted">
                  What drives the writing is a fascination with a particular
                  tension: the one between meaninglessness and the stubborn human
                  desire to live well anyway.
                </p>
              </div>
            </div>

            <hr className="my-8 border-warm-200 dark:border-dark-border" />

            <div className="space-y-5 text-sm leading-relaxed text-warm-600 dark:text-dark-muted">
              <p>
                I keep circling back to the same questions — why do we care so much
                about things that don&apos;t, in any cosmic sense, matter? And what
                happens when we stop pretending they do?
              </p>
              <p>
                This blog isn&apos;t academic philosophy. It&apos;s practical
                reflection — like a thoughtful conversation over coffee. I write
                about nihilism without the despair, about meaning-making without the
                delusion, and about the strange beauty of carrying on when you know
                the universe doesn&apos;t especially care that you do.
              </p>
              <p>
                I started this space because I kept having thoughts that were too
                long for a journal entry and too personal for an essay submission.
                Somewhere between the two, this blog was born — a place to think out
                loud, to work through ideas in public, and maybe to find a few
                people who are wrestling with the same things.
              </p>
              <p className="text-warm-700 dark:text-dark-text">
                If anything here resonates, I&apos;d love to hear from you.{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-accent underline underline-offset-2 transition-colors hover:text-accent-hover"
                >
                  Get in touch
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
