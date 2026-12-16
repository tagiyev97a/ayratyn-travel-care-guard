import { useEffect, useRef } from "react";
import { ArrowUpRight, Check, Mail, MapPin, Phone, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { travelContact, travelCopy, type TravelSection } from "./copy";
import hero from "@/assets/travel-hero-ashgabat.webp";
import tidsLogo from "@/assets/iata-tids.webp";
import aircraft from "@/assets/travel-aircraft.webp";
import turkmenistan from "@/assets/travel-turkmenistan.webp";
import world from "@/assets/travel-world.webp";
import hotel from "@/assets/travel-hotel.webp";
import agencyLogo from "@/assets/ayratyn-thy.png.asset.json";

function ServiceSection({ content, image, alt, reverse = false, prominent = false, logoAlt }: {
  content: TravelSection; image: string; alt: string; reverse?: boolean; prominent?: boolean; logoAlt?: string;
}) {
  return (
    <section id={content.id} aria-labelledby={`${content.id}-heading`} className={`border-b ${prominent ? "bg-logo-surface text-logo-foreground" : "bg-background"}`}>
      <div data-reveal="shown" className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:gap-14 md:py-24 lg:grid-cols-2">
        <div className={`relative min-w-0 ${reverse ? "lg:order-2" : ""}`}>
          <img src={image} alt={alt} width={1000} height={1000} loading="lazy" className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]" />
          {prominent && <div className="bg-logo-surface px-6 py-5"><img src={agencyLogo.url} alt={logoAlt} width={1747} height={743} loading="lazy" className="mx-auto h-auto w-full max-w-sm object-contain" /></div>}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{content.eyebrow}</p>
          <h2 id={`${content.id}-heading`} className="mt-5 text-3xl font-medium leading-tight tracking-normal md:text-4xl">{content.heading}</h2>
          <div className="mt-6 space-y-4 text-sm leading-7 text-muted-foreground">{content.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
          <h3 className="mt-8 font-sans text-sm font-semibold tracking-normal">{content.servicesLabel}</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {content.services.map(service => <li key={service} className="flex items-start gap-2.5 text-sm leading-6"><Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" /><span>{service}</span></li>)}
          </ul>
          <Button asChild size="lg" className="mt-8 h-auto min-h-12 max-w-full whitespace-normal py-3 text-left shadow-none"><a href="#travel-contact">{content.cta}<ArrowUpRight aria-hidden="true" /></a></Button>
        </div>
      </div>
    </section>
  );
}

export function TourismPage() {
  const { lang } = useLang();
  const c = travelCopy[lang];
  const tidsLabel = { en: "TIDS No.", tk: "TIDS belgisi:", ru: "Номер TIDS:" }[lang];
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const elements = mainRef.current?.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!elements || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.setAttribute("data-reveal", "shown"); observer.unobserve(entry.target); } });
    }, { threshold: 0.05 });
    elements.forEach(element => { if (element.getBoundingClientRect().top > window.innerHeight) element.setAttribute("data-reveal", "hidden"); observer.observe(element); });
    return () => { observer.disconnect(); elements.forEach(element => element.setAttribute("data-reveal", "shown")); };
  }, [lang]);
  return (
    <main ref={mainRef}>
      <section className="travel-hero relative isolate flex items-end overflow-hidden bg-ink text-ink-foreground" aria-labelledby="tourism-title">
        <img src={hero} alt={c.alt.hero} width={2048} height={1066} fetchPriority="high" className="travel-hero-photo absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="travel-hero-shade" />
        <div className="travel-hero-content mx-auto w-full max-w-6xl px-6">
          <a className="travel-hero-tids" href="https://www.iata.org/tids/" target="_blank" rel="noopener noreferrer"><img src={tidsLogo} alt="IATA TIDS Recognition Stamp" width={2000} height={2000} /><span>{tidsLabel} 96259144</span></a>
          <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em]">AÝRATYN HYZMAT</p>
          <h1 id="tourism-title" className="mt-5 max-w-3xl text-4xl font-medium leading-tight tracking-normal md:text-6xl">{c.heroTitle}</h1>
          <p className="mt-5 max-w-xl text-lg leading-7">{c.heroSubtitle}</p>
          <Button asChild size="lg" className="mt-8 h-auto min-h-12 max-w-full whitespace-normal bg-logo-surface py-3 text-logo-foreground shadow-none hover:bg-logo-surface/90"><a href="#travel-contact">{c.heroCta}<ArrowUpRight aria-hidden="true" /></a></Button>
          </div>
        </div>
      </section>
      <ServiceSection content={c.agency} image={aircraft} alt={c.alt.aircraft} prominent logoAlt={c.alt.agencyLogo} />
      <ServiceSection content={c.turkmenistan} image={turkmenistan} alt={c.alt.turkmenistan} reverse />
      <ServiceSection content={c.world} image={world} alt={c.alt.world} />
      <ServiceSection content={c.hotels} image={hotel} alt={c.alt.hotel} reverse />
      <section id="travel-contact" aria-labelledby="travel-contact-heading" className="scroll-mt-28 bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:py-24 lg:grid-cols-2 lg:gap-20">
          <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{c.contactLabel}</p><h2 id="travel-contact-heading" className="mt-5 text-4xl font-medium leading-tight tracking-normal md:text-5xl">{c.contactHeading}</h2><p className="mt-6 max-w-lg text-base leading-8 opacity-85">{c.contactText}</p></div>
          <dl className="grid gap-6 self-center sm:grid-cols-2 lg:border-l lg:border-ink-foreground/20 lg:pl-10">
            <div className="sm:col-span-2"><dt className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-70"><Mail className="size-4" aria-hidden="true" />{c.email}</dt><dd className="mt-2"><a className="break-all text-lg hover:text-accent" href={`mailto:${travelContact.email}`}>{travelContact.email}</a></dd></div>
            <div><dt className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-70"><Smartphone className="size-4" aria-hidden="true" />{c.mobile}</dt><dd className="mt-2"><a className="text-lg hover:text-accent" href={`tel:${travelContact.mobile.replace(/\s/g, "")}`}>{travelContact.mobile}</a></dd></div>
            <div><dt className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-70"><Phone className="size-4" aria-hidden="true" />{c.office}</dt><dd className="mt-2"><a className="text-lg hover:text-accent" href={`tel:${travelContact.office.replace(/\s/g, "")}`}>{travelContact.office}</a></dd></div>
            <div className="sm:col-span-2"><dt className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-70"><MapPin className="size-4" aria-hidden="true" />{c.location}</dt><dd className="mt-2 text-lg">{c.locationValue}</dd></div>
          </dl>
        </div>
      </section>
    </main>
  );
}