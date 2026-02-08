"use client";

import { useState, useEffect } from "react";
import { Twitter, Link2, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ShareLinksProps {
  title: string;
  slug: string;
}

export function ShareLinks({ title, slug }: ShareLinksProps) {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState(`/blog/${slug}`);

  useEffect(() => {
    setUrl(`${window.location.origin}/blog/${slug}`);
  }, [slug]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = url;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;

  return (
    <div className="flex items-center gap-2">
      <span
        className={cn(
          "text-xs font-medium uppercase tracking-wider",
          "text-warm-400 dark:text-dark-muted"
        )}
      >
        Share
      </span>
      <a
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full",
          "text-warm-500 transition-colors",
          "hover:bg-warm-100 hover:text-warm-700",
          "dark:text-dark-muted dark:hover:bg-dark-surface dark:hover:text-dark-text"
        )}
        aria-label="Share on Twitter"
      >
        <Twitter className="h-4 w-4" />
      </a>
      <button
        onClick={handleCopy}
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full",
          "text-warm-500 transition-colors",
          "hover:bg-warm-100 hover:text-warm-700",
          "dark:text-dark-muted dark:hover:bg-dark-surface dark:hover:text-dark-text"
        )}
        aria-label="Copy link"
      >
        {copied ? (
          <Check className="h-4 w-4 text-sage" />
        ) : (
          <Link2 className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}
