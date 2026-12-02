"use client";

import { useState } from "react";
import { Facebook, Link2, Linkedin, Mail, MessageCircle } from "lucide-react";

export default function ShareActions({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const shareLinks = [
    { label: "Share on LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, icon: <Linkedin className="h-4 w-4" /> },
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`, icon: <MessageCircle className="h-4 w-4" /> },
    { label: "Share on Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, icon: <Facebook className="h-4 w-4" /> },
    { label: "Share by email", href: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`, icon: <Mail className="h-4 w-4" /> },
  ];

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Share article">
      <span className="mr-2 text-sm font-semibold text-[#071F1B]/65">Share</span>
      {shareLinks.map(({ label, href, icon }) => (
        <a key={label} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"} aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF6A]/45 text-[#071F1B] transition-colors hover:border-[#891A1A] hover:text-[#891A1A]">{icon}</a>
      ))}
      <button type="button" onClick={copyLink} aria-label="Copy article link" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF6A]/45 text-[#071F1B] transition-colors hover:border-[#891A1A] hover:text-[#891A1A]"><Link2 className="h-4 w-4" /></button>
      <span aria-live="polite" className="sr-only">{copied ? "Link copied" : ""}</span>
    </div>
  );
}
