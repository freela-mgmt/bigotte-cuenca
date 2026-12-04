import { ActionLink, Arrow, SectionLabel, Stars } from '@bigotte/design-system';
import { content as c, config } from '../lib/content';
import { Reveal } from '../components/reveal';

const media = (name: string) => config.basePath + '/media/' + name;
function Photo({ name, alt, portrait = false }: { name: string; alt: string; portrait?: boolean }) {
  return <picture><source type="image/webp" srcSet={`${media(name + '-480.webp')} 480w, ${media(name + '-800.webp')} 800w, ${media(name + '-1200.webp')} 1200w`} sizes={portrait ? '(min-width:1024px) 50vw, 100vw' : '(min-width:768px) 45vw, 100vw'} /><img src={media(name + '-800.webp')} alt={alt} width={800} height={1200} loading={portrait ? 'eager' : 'lazy'} fetchPriority={portrait ? 'high' : 'auto'} decoding="async" className={portrait ? 'h-full w-full object-cover object-center lg:object-contain lg:object-bottom' : 'h-full w-full object-cover'} /></picture>;
}

export default function Page() {
  const structuredData = { '@context': 'https://schema.org', '@type': 'HairSalon', name: c.name + ' Barbershop & Lounge', url: config.siteUrl + config.basePath + '/', telephone: c.contact.phone, address: { '@type': 'PostalAddress', streetAddress: c.contact.address, addressLocality: 'Cuenca', addressCountry: 'EC' }, geo: { '@type': 'GeoCoordinates', latitude: c.contact.latitude, longitude: c.contact.longitude }, sameAs: [c.contact.instagram, c.contact.facebook] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    <a href="#contenido" className="sr-only z-50 bg-card px-6 py-3 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">{c.ui.skip}</a>
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="shell flex h-header items-center justify-between gap-6">
        <a href="#inicio" aria-label={`${c.name} ${c.descriptor} — ${c.ui.backTop}`} className="shrink-0"><span className="block font-display text-brand font-semibold">{c.name}</span><span className="mt-1 block text-[.55rem] font-medium tracking-widest">{c.descriptor}</span></a>
        <nav aria-label={c.descriptor} className="hidden items-center gap-9 text-sm lg:flex">{c.nav.map(n => <a key={n.href} href={n.href} className="border-b border-transparent py-2 transition-colors duration-hover hover:border-foreground">{n.label}</a>)}</nav>
        <ActionLink href={c.contact.whatsapp} className="hidden text-sm sm:inline-flex">{c.ui.reserve}</ActionLink>
        <a href={`tel:${c.contact.phone}`} className="inline-flex min-h-12 items-center gap-3 text-sm font-medium sm:hidden">{c.contact.phoneDisplay}<Arrow diagonal className="h-4 w-4" /></a>
      </div>
    </header>
    <main id="contenido">
      <section id="inicio" className="relative isolate overflow-hidden bg-primary text-on-primary">
        <div className="shell relative grid lg:min-h-hero lg:grid-cols-12">
          <div className="relative z-30 py-8 motion-safe:animate-hero-title md:py-16 lg:col-span-5 lg:flex lg:flex-col lg:justify-center lg:py-20">
            <p className="eyebrow mb-7 flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-on-primary" aria-hidden="true" />{c.hero.eyebrow}</p>
            <h1 className="max-w-xl font-display text-hero font-semibold">{c.hero.line1}<br />{c.hero.line2}</h1>
            <p className="mt-7 max-w-sm text-base leading-relaxed md:text-lg">{c.hero.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4"><ActionLink href={c.contact.whatsapp}>{c.ui.reserve}</ActionLink><a href="#servicios" className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium">{c.ui.services}<Arrow diagonal className="h-4 w-4" /></a></div>
            <p className="eyebrow mt-10 hidden text-on-primary/80 lg:block">{c.hero.detail}</p>
          </div>
          <figure className="relative z-10 -mx-6 -mt-8 h-portrait-mobile motion-safe:animate-hero-photo md:mx-0 lg:absolute lg:inset-y-0 lg:left-hero-photo lg:right-hero-proof lg:m-0 lg:h-auto">
            <Photo name="portrait" alt={c.hero.portraitAlt} portrait />
            <figcaption className="absolute left-6 top-4 z-20 rounded-action bg-background px-3 py-1 text-xs text-foreground lg:bottom-4 lg:left-1/4 lg:top-auto">{c.ui.illustrative}</figcaption>
          </figure>
          <div className="relative z-30 pb-10 motion-safe:animate-hero-proof lg:col-span-3 lg:col-start-10 lg:flex lg:flex-col lg:justify-center lg:py-16">
            <a href={c.contact.maps} className="flex items-center justify-between gap-5 rounded-panel border border-on-primary/10 bg-card px-5 py-5 text-card-foreground shadow-proof lg:block">
              <div className="flex items-baseline gap-2"><strong className="font-display text-5xl font-medium tracking-tight">{c.hero.rating}</strong><span className="text-sm text-muted-foreground">/ 5</span></div><div className="lg:mt-3"><Stars /><p className="mt-2 text-xs">{c.hero.ratingCaption}</p><p className="mt-2 inline-flex items-center gap-2 text-xs font-medium">{c.ui.readReviews}<Arrow diagonal className="h-3 w-3" /></p></div>
            </a>
            {c.hero.quotes.map((quote, i) => <a key={quote.author} href={c.contact.maps} className={`mt-5 hidden rounded-panel border border-on-primary/10 bg-card p-5 text-card-foreground shadow-proof xl:block ${i ? 'ml-10 max-w-proof-small' : 'ml-5 max-w-proof'}`}><Stars /><blockquote className="my-3 text-sm leading-relaxed">“{quote.text}”</blockquote><p className="text-xs font-medium">{quote.author}</p><p className="mt-1 text-xs text-muted-foreground">{c.ui.google}</p></a>)}
          </div>
        </div>
      </section>
      <section id="servicios" className="section bg-feature">
        <div className="shell">
          <div className="mb-14 grid gap-7 md:grid-cols-2 md:items-end"><div><SectionLabel>{c.services.eyebrow}</SectionLabel><h2 className="max-w-lg text-section font-medium">{c.services.title}</h2></div><p className="max-w-md text-base leading-relaxed text-muted-foreground md:justify-self-end">{c.services.description}</p></div>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5"><figure className="relative aspect-[4/5] overflow-hidden"><Photo name="haircut" alt={c.services.photoAlt} /><figcaption className="absolute bottom-4 left-4 rounded-action bg-background px-3 py-1 text-xs">{c.ui.illustrative}</figcaption></figure></Reveal>
            <div className="lg:col-span-7">{c.services.items.map(item => <a href={c.contact.whatsapp} key={item.number} className="group grid grid-cols-[2rem_1fr_auto] gap-4 border-t border-border py-7 transition-colors duration-hover hover:bg-background"><span className="pt-2 text-xs text-muted-foreground">{item.number}</span><div><h3 className="text-3xl font-medium tracking-tight md:text-4xl">{item.title}</h3><p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">{item.description}</p></div><Arrow diagonal className="mt-2 transition-transform duration-hover ease-out motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1" /></a>)}<p className="border-t border-border pt-6 text-sm text-muted-foreground">{c.services.note}</p></div>
          </div>
        </div>
      </section>
      <section id="experiencia" className="section">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
          <div><SectionLabel>{c.experience.eyebrow}</SectionLabel><h2 className="max-w-lg text-section font-medium">{c.experience.title}</h2><p className="mt-7 max-w-lg text-base leading-relaxed text-muted-foreground">{c.experience.description}</p><p className="my-10 border-l-2 border-primary pl-5 font-display text-2xl">{c.experience.highlight}</p><ActionLink href={c.contact.whatsapp}>{c.ui.reserve}</ActionLink></div>
          <Reveal><figure className="relative aspect-[5/4] overflow-hidden"><Photo name="grooming" alt={c.experience.photoAlt} /><figcaption className="absolute bottom-4 left-4 rounded-action bg-background px-3 py-1 text-xs">{c.ui.illustrative}</figcaption></figure></Reveal>
        </div>
        <div className="shell mt-20"><h3 className="mb-8 text-2xl font-medium">{c.experience.bookingTitle}</h3><ol className="grid gap-8 border-t border-border pt-8 md:grid-cols-3">{c.experience.steps.map(step => <li key={step.number}><span className="text-xs text-muted-foreground">{step.number}</span><h4 className="mt-4 font-display text-xl font-medium">{step.title}</h4><p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">{step.description}</p></li>)}</ol></div>
      </section>
      <section id="opiniones" className="border-y border-border bg-card py-14">
        <div className="shell grid items-center gap-10 lg:grid-cols-12"><div className="lg:col-span-5"><SectionLabel>{c.proof.eyebrow}</SectionLabel><h2 className="font-display text-4xl font-medium tracking-tight">{c.proof.title}</h2><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.proof.description}</p></div><div className="flex gap-12 lg:col-span-4 lg:justify-center"><div><strong className="font-display text-6xl font-medium tracking-tight">{c.proof.rating}</strong><p className="mt-2 text-xs text-muted-foreground">{c.proof.ratingLabel}</p></div><div className="border-l border-border pl-10"><strong className="font-display text-6xl font-medium tracking-tight">{c.proof.total}</strong><p className="mt-2 text-xs text-muted-foreground">{c.proof.totalLabel}</p></div></div><a href={c.contact.maps} className="inline-flex min-h-12 items-center gap-4 text-sm font-medium underline underline-offset-4 lg:col-span-3 lg:justify-self-end">{c.ui.readReviews}<Arrow diagonal /></a><p className="text-xs text-muted-foreground lg:col-span-12">{c.ui.sourceDate}</p></div>
      </section>
      <section id="preguntas" className="section">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-20"><div className="lg:col-span-5"><SectionLabel>{c.faq.eyebrow}</SectionLabel><h2 className="max-w-sm text-section font-medium">{c.faq.title}</h2></div><div className="lg:col-span-7">{c.faq.items.map(item => <details key={item.question} className="group border-t border-border py-6"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 font-display text-xl font-medium [&::-webkit-details-marker]:hidden">{item.question}<span aria-hidden="true" className="text-2xl font-normal group-open:hidden">+</span><span aria-hidden="true" className="hidden text-2xl font-normal group-open:inline">−</span></summary><p className="max-w-xl pb-2 pt-4 text-sm leading-relaxed text-muted-foreground">{item.answer}</p></details>)}</div></div>
      </section>
      <section id="visita" className="section bg-secondary text-on-primary">
        <div className="shell"><div className="grid gap-10 lg:grid-cols-12"><div className="lg:col-span-7"><SectionLabel light>{c.visit.eyebrow}</SectionLabel><h2 className="max-w-2xl text-section font-medium">{c.visit.title}</h2><p className="mt-6 max-w-md text-base leading-relaxed">{c.visit.description}</p><div className="mt-8 flex flex-wrap gap-4"><ActionLink href={c.contact.whatsapp}>{c.ui.reserve}</ActionLink><ActionLink secondary href={c.contact.maps}>{c.ui.map}</ActionLink></div></div><div className="space-y-9 lg:col-span-4 lg:col-start-9"><div><p className="eyebrow mb-4">{c.visit.locationLabel}</p><p className="max-w-sm text-base leading-relaxed">{c.contact.address}<br />{c.contact.city}</p><a href={`tel:${c.contact.phone}`} className="mt-4 inline-flex min-h-11 items-center gap-3 text-xl font-medium">{c.contact.phoneDisplay}<Arrow diagonal /></a></div><div><p className="eyebrow mb-4">{c.visit.hoursLabel}</p><dl className="space-y-3 text-sm">{c.visit.hours.map(hour => <div key={hour.day} className="flex flex-wrap justify-between gap-3"><dt>{hour.day}</dt><dd>{hour.time}</dd></div>)}</dl><p className="mt-4 text-xs leading-relaxed">{c.ui.hourNote}</p></div></div></div></div>
      </section>
    </main>
    <footer className="shell pb-28 pt-12 sm:pb-10"><div className="flex flex-wrap items-center justify-between gap-8 border-b border-border pb-8"><a href="#inicio" className="font-display text-brand font-semibold">{c.name}</a><p className="text-sm">{c.ui.footerNote}</p><div className="flex gap-6 text-sm"><a href={c.contact.instagram} className="inline-flex min-h-11 items-center gap-2">{c.ui.instagram}<Arrow diagonal className="h-4 w-4" /></a><a href={c.contact.facebook} className="inline-flex min-h-11 items-center gap-2">{c.ui.facebook}<Arrow diagonal className="h-4 w-4" /></a></div></div><div className="grid gap-4 pt-7 text-xs leading-relaxed text-muted-foreground md:grid-cols-2"><p>{c.ui.preview}<br />{c.ui.copyright}</p><p className="max-w-xl md:justify-self-end">{c.ui.credits}<br />{c.ui.photoCredit}</p></div></footer>
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] sm:hidden"><ActionLink href={c.contact.whatsapp} className="w-full">{c.ui.reserve}</ActionLink></div>
  </>;
}
