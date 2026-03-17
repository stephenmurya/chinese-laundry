import { MessageCircle, PhoneCall } from "lucide-react";
import { business, directWhatsAppHref, navigation } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-soft/70 bg-background/92 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand/10 font-heading text-base font-semibold text-brand">
            CL
          </span>
          <span>
            <span className="block font-heading text-lg font-semibold text-foreground">
              Chinese Laundry
            </span>
            <span className="hidden text-xs uppercase tracking-[0.22em] text-text-muted sm:block">
              Drycleaning in Mafoluku, Lagos
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-text-muted md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={directWhatsAppHref}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full border border-border-soft bg-white px-4 py-2 text-sm font-semibold text-foreground transition hover:border-brand/30 hover:text-brand sm:inline-flex sm:items-center sm:gap-2"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
          <a
            href={business.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-strong"
          >
            <PhoneCall className="h-4 w-4" />
            Call Now
          </a>
        </div>
      </div>

      <nav className="border-t border-border-soft/70 md:hidden">
        <div className="mx-auto flex max-w-6xl items-center gap-6 overflow-x-auto px-4 py-3 text-sm font-medium text-text-muted sm:px-6">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 transition hover:text-brand"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
