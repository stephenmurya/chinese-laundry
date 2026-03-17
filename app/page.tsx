import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import {
  ArrowRight,
  BedDouble,
  Check,
  CheckCircle2,
  Clock3,
  MapPin,
  MessageCircle,
  Package,
  PhoneCall,
  ShieldCheck,
  Shirt,
  Sparkles,
  Star,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { SiteHeader } from "@/components/site-header";
import {
  business,
  businessDescription,
  directWhatsAppHref,
} from "@/lib/site";

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

const services: Array<{
  title: string;
  description: string;
  icon: IconType;
}> = [
  {
    title: "Premium Dry Cleaning",
    description:
      "Refined garment care for suits, dresses, uniforms, and occasion wear that deserve a crisp, polished finish.",
    icon: Sparkles,
  },
  {
    title: "Laundry Services",
    description:
      "Dependable everyday washing and finishing for personal and family wardrobe essentials.",
    icon: Shirt,
  },
  {
    title: "Expert Pressing",
    description:
      "Careful pressing that restores structure, sharp lines, and a professional presentation for work and events.",
    icon: Clock3,
  },
  {
    title: "Delicate & Special Fabrics",
    description:
      "Thoughtful handling for lace, silk, embellished pieces, and fabrics that need extra attention.",
    icon: ShieldCheck,
  },
  {
    title: "Shirt Finishing",
    description:
      "Neat collars, smooth cuffs, and ready-to-wear shirt care for busy professionals and households.",
    icon: Package,
  },
  {
    title: "Bedding & Household Items",
    description:
      "Fresh, spotless care for duvets, bed linens, curtains, and household textiles.",
    icon: BedDouble,
  },
];

const benefits: Array<{
  title: string;
  description: string;
  icon: IconType;
}> = [
  {
    title: "Meticulous Attention",
    description:
      "Every item is handled with care so garments return looking sharp, fresh, and well-presented.",
    icon: CheckCircle2,
  },
  {
    title: "Quality Results",
    description:
      "A premium-minded process focused on dependable finishing and long-lasting garment care.",
    icon: Star,
  },
  {
    title: "Fast Turnaround",
    description:
      "Quick response by phone or WhatsApp and efficient service for your routine laundry needs.",
    icon: Clock3,
  },
  {
    title: "Neighborhood Trusted",
    description:
      "Serving Mafoluku, Oshodi, and nearby Lagos customers with approachable, reliable local service.",
    icon: MapPin,
  },
];

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80",
    alt: "Well-arranged garments hanging neatly in a bright, elegant setting.",
  },
  {
    src: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    alt: "Freshly cleaned shirts hanging in a tidy row.",
  },
  {
    src: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
    alt: "A carefully prepared outfit showing premium garment presentation.",
  },
];

const trustPoints = [
  "Professional garment and household textile care",
  "Phone and WhatsApp enquiries for quick assistance",
  "Mon - Sat, 8:00 AM - 7:00 PM",
];

const aboutChecks = [
  "Serving customers around Mafoluku, Oshodi, and nearby Lagos neighborhoods",
  "Carefully finished shirts, delicate fabrics, bedding, and everyday essentials",
  "Warm, reliable service with a premium standard of presentation",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "DryCleaningOrLaundry",
  name: business.fullName,
  description: businessDescription,
  slogan: business.tagline,
  telephone: business.phoneDisplay,
  url: business.mapsLink,
  image: heroImages.map((image) => image.src),
  address: {
    "@type": "PostalAddress",
    streetAddress: "17 Ajibulu Street, Oja Busstop, Mafoluku Oshodi",
    addressLocality: "Lagos",
    addressRegion: "Lagos",
    addressCountry: "NG",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "08:00",
      closes: "19:00",
    },
  ],
  areaServed: ["Mafoluku", "Oshodi", "Lagos"],
};

const primaryButtonClasses =
  "inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const secondaryButtonClasses =
  "inline-flex items-center justify-center gap-2 rounded-full border border-border-soft bg-white px-6 py-3 text-sm font-semibold text-foreground transition hover:border-brand/30 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="home" className="overflow-x-hidden">
        <section className="relative isolate">
          <div className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(circle_at_top_left,_rgba(217,119,6,0.14),_transparent_38%),radial-gradient(circle_at_top_right,_rgba(185,28,28,0.12),_transparent_35%),linear-gradient(180deg,_#fffdf8_0%,_#fafaf7_100%)]" />
          <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-14">
            <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand/10 bg-white/85 px-4 py-2 text-sm font-medium text-brand shadow-soft backdrop-blur">
                  <Sparkles className="h-4 w-4" />
                  Impeccable Clean, Timeless Care
                </div>
                <div className="space-y-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-text-muted">
                    Professional Dry Cleaning in Mafoluku, Oshodi
                  </p>
                  <h1 className="max-w-2xl font-heading text-4xl leading-tight font-semibold text-foreground sm:text-5xl lg:text-6xl">
                    Chinese Laundry & Drycleaning
                  </h1>
                  <p className="max-w-2xl text-base leading-8 text-text-muted sm:text-lg">
                    Expert cleaning with precision for garments, bedding, and
                    household essentials. We deliver a crisp, dependable finish
                    with service that feels polished, local, and reassuring.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a className={primaryButtonClasses} href="#contact">
                    Contact Us Today
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    className={secondaryButtonClasses}
                    href={directWhatsAppHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Us
                  </a>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {trustPoints.map((point) => (
                    <div
                      key={point}
                      className="rounded-3xl border border-border-soft/80 bg-white/85 px-4 py-4 text-sm leading-6 text-text-muted shadow-soft backdrop-blur"
                    >
                      <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand/10 text-brand">
                        <Check className="h-4 w-4" />
                      </span>
                      <p>{point}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mx-auto w-full max-w-xl lg:max-w-none">
                <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white p-3 shadow-card">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                    <Image
                      src={heroImages[0].src}
                      alt={heroImages[0].alt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 38rem, 100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                      <div className="max-w-xs space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/75">
                          Premium Wardrobe Care
                        </p>
                        <p className="font-heading text-2xl font-semibold">
                          Crisp finishing with a careful touch
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white/12 px-4 py-3 text-right backdrop-blur">
                        <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                          Open
                        </p>
                        <p className="text-sm font-semibold">Mon - Sat</p>
                        <p className="text-sm text-white/80">8AM - 7PM</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
                  <div className="relative overflow-hidden rounded-[1.75rem] border border-border-soft bg-surface shadow-soft">
                    <div className="relative aspect-[4/4.6]">
                      <Image
                        src={heroImages[1].src}
                        alt={heroImages[1].alt}
                        fill
                        sizes="(min-width: 640px) 15rem, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4">
                    <div className="relative overflow-hidden rounded-[1.75rem] border border-border-soft bg-surface shadow-soft">
                      <div className="relative aspect-[16/10]">
                        <Image
                          src={heroImages[2].src}
                          alt={heroImages[2].alt}
                          fill
                          sizes="(min-width: 640px) 20rem, 100vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <div className="rounded-[1.75rem] border border-brand/10 bg-[linear-gradient(135deg,_rgba(255,255,255,0.95)_0%,_rgba(248,244,238,0.96)_100%)] p-6 shadow-soft">
                      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-text-muted">
                        Care Promise
                      </p>
                      <p className="mt-3 font-heading text-2xl font-semibold text-foreground">
                        Elegant results for daily wear and special pieces alike.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Our Services"
              title="Reliable garment and household cleaning, thoughtfully finished."
              description="From premium dry cleaning to freshly pressed shirts and spotless bedding, our services are built for neat presentation and everyday convenience."
            />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="group rounded-[1.75rem] border border-border-soft bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-card"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-heading text-2xl font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-text-muted sm:text-base">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-surface-muted py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="A polished, neighborhood-friendly standard of care."
              description="We combine careful handling, approachable service, and efficient turnaround so your clothes and home textiles always look their best."
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              {benefits.map((benefit) => (
                <article
                  key={benefit.title}
                  className="rounded-[1.75rem] border border-border-soft/80 bg-white p-6 shadow-soft sm:p-8"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-1 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                      <benefit.icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-heading text-2xl font-semibold text-foreground">
                        {benefit.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-text-muted sm:text-base">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="py-20 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.92fr] lg:px-8">
            <div className="space-y-6">
              <SectionHeading
                eyebrow="About Chinese Laundry"
                title="Dedicated dry cleaning service in Mafoluku Oshodi."
                description="Chinese Laundry & Drycleaning provides expert care and impeccable results for your wardrobe and home textiles. We focus on consistent finishing, respectful handling, and service that helps local customers look prepared every day."
              />
              <div className="grid gap-3">
                {aboutChecks.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-border-soft/80 bg-white px-4 py-4 shadow-soft"
                  >
                    <span className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Check className="h-4 w-4" />
                    </span>
                    <p className="text-sm leading-7 text-text-muted sm:text-base">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="rounded-[2rem] border border-border-soft bg-[linear-gradient(180deg,_#ffffff_0%,_#f8f4ee_100%)] p-8 shadow-card sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-text-muted">
                Visit Us
              </p>
              <h3 className="mt-4 font-heading text-3xl font-semibold text-foreground">
                Local service, premium presentation.
              </h3>
              <p className="mt-4 text-sm leading-7 text-text-muted sm:text-base">
                Whether you need everyday laundry, special fabric care, or
                sharply finished shirts, we make it easy to reach us and get a
                dependable result.
              </p>

              <div className="mt-8 space-y-5 rounded-[1.5rem] border border-border-soft/80 bg-white/90 p-6 shadow-soft">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-text-muted">
                    Address
                  </p>
                  <p className="mt-2 text-base leading-7 text-foreground">
                    {business.address}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-text-muted">
                    Contact
                  </p>
                  <a
                    className="mt-2 inline-flex items-center gap-2 text-base font-semibold text-brand transition hover:text-brand-strong"
                    href={business.phoneHref}
                  >
                    <PhoneCall className="h-4 w-4" />
                    {business.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-text-muted">
                    Hours
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-4 text-sm text-foreground sm:text-base">
                    <span>Mon - Sat</span>
                    <span>8:00 AM - 7:00 PM</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-4 text-sm text-text-muted sm:text-base">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section id="contact" className="bg-surface-muted py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Contact & Location"
              title="Reach us by call, WhatsApp, or visit our Mafoluku location."
              description="Share what you need cleaned, ask a question, or get directions to our shop. The form below prepares a WhatsApp message for a quick response."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-[1.02fr_0.98fr]">
              <div className="space-y-6">
                <div className="rounded-[2rem] border border-border-soft bg-white p-6 shadow-soft sm:p-8">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-text-muted">
                        Address
                      </p>
                      <p className="mt-3 text-base leading-7 text-foreground">
                        {business.address}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-text-muted">
                        Phone & WhatsApp
                      </p>
                      <div className="mt-3 flex flex-col gap-3">
                        <a
                          className="inline-flex items-center gap-2 text-base font-semibold text-brand transition hover:text-brand-strong"
                          href={business.phoneHref}
                        >
                          <PhoneCall className="h-4 w-4" />
                          Call {business.phoneDisplay}
                        </a>
                        <a
                          className="inline-flex items-center gap-2 text-base font-semibold text-brand transition hover:text-brand-strong"
                          href={directWhatsAppHref}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <MessageCircle className="h-4 w-4" />
                          Chat on WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a className={primaryButtonClasses} href={business.phoneHref}>
                      <PhoneCall className="h-4 w-4" />
                      Call Now
                    </a>
                    <a
                      className={secondaryButtonClasses}
                      href={directWhatsAppHref}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send a WhatsApp Message
                    </a>
                  </div>
                </div>

                <div className="overflow-hidden rounded-[2rem] border border-border-soft bg-white shadow-soft">
                  <div className="flex items-center justify-between border-b border-border-soft px-6 py-4">
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Find Chinese Laundry
                      </p>
                      <p className="text-sm text-text-muted">
                        Oja Busstop, Mafoluku Oshodi, Lagos
                      </p>
                    </div>
                    <a
                      className="text-sm font-semibold text-brand transition hover:text-brand-strong"
                      href={business.mapsLink}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open Map
                    </a>
                  </div>
                  <div className="aspect-[16/13] w-full">
                    <iframe
                      title="Chinese Laundry & Drycleaning location map"
                      src={business.mapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full border-0"
                    />
                  </div>
                </div>
              </div>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border-soft bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 text-sm text-text-muted sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="font-heading text-lg font-semibold text-foreground">
              {business.fullName}
            </p>
            <p className="mt-1">{business.tagline}</p>
          </div>
          <div className="space-y-1 text-sm lg:text-right">
            <p>{business.address}</p>
            <p>{business.phoneDisplay}</p>
            <p>
              Copyright {new Date().getFullYear()} {business.name}. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
