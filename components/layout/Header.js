"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import settings from "@/data/settings.json";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import Button from "@/components/ui/Button";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrollPosition(20);
  const pathname = usePathname();

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-border-warm bg-cream/95 backdrop-blur-md"
          : "border-b border-transparent bg-cream/85 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-serif text-xl font-semibold tracking-tight text-ink sm:text-2xl"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="/icons/logo.svg"
            alt={`${settings.siteName} emblem`}
            width={34}
            height={34}
            className="h-8 w-8 rounded-lg"
          />
          <span>{settings.siteName}</span>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {settings.navLinks.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  active ? "text-ink underline decoration-gold decoration-2 underline-offset-6" : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href="/contact/#book-shoot" variant="primary" size="sm">
            Book a Shoot
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-warm text-ink lg:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border-warm bg-cream px-4 py-6 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {settings.navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-base font-medium ${
                    active ? "bg-cream-dark text-ink" : "text-ink-muted hover:bg-cream-dark hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-2">
              <Button
                href="/contact/#book-shoot"
                variant="primary"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Book a Shoot
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
