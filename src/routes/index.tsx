import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  Wind, Droplets, Flame, Waves, Phone, MapPin, ArrowRight, Menu, X, Check,
  Building2, Layers, CalendarCheck, Compass,
} from "lucide-react";
import hero from "@/assets/hero.jpg";
import hvac from "@/assets/hvac.jpg";
import fire from "@/assets/fire.jpg";
import plumbing from "@/assets/plumbing.jpg";
import pool from "@/assets/pool.jpg";
import building from "@/assets/building.jpg";
import { ChatBot } from "@/components/ChatBot";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NC Works — Installations techniques du bâtiment à Casablanca" },
      { name: "description", content: "Climatisation, ventilation, chauffage, plomberie, protection incendie, traitement d'air et piscine. NC Works, Casablanca, depuis 2018." },
      { property: "og:title", content: "NC Works — Installations techniques du bâtiment" },
      { property: "og:description", content: "Des installations techniques pour des bâtiments plus confortables et plus sûrs. Casablanca, depuis 2018." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHONE = "+212661606124";
const PHONE_LABEL = "+212 661 606 124";
const ADDRESS = "45, rue Abdelkader Mouftakar, 2e étage, 20000 Casablanca, Maroc";

const nav = [
  ["Expertises", "#expertises"],
  ["Solutions", "#solutions"],
  ["À propos", "#apropos"],
  ["Contact", "#contact"],
] as const;

const poles = [
  { icon: Wind, title: "Confort climatique", items: ["Climatisation", "Ventilation", "Chauffage", "Traitement d'air"], tone: "text-primary" },
  { icon: Droplets, title: "Fluides & sanitaire", items: ["Plomberie", "Sanitaire"], tone: "text-primary" },
  { icon: Flame, title: "Protection incendie", items: ["PCI", "Désenfumage", "Extinction automatique"], tone: "text-accent" },
  { icon: Waves, title: "Piscine & solutions aquatiques", items: ["Filtration de piscine", "Cascade"], tone: "text-primary" },
];

function Eyebrow({ children, dark }: { children: string; dark?: boolean }) {
  return (
    <p className={`mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] ${dark ? "text-ink-muted" : "text-muted-foreground"}`}>
      <span className="h-px w-8 bg-primary" />
      {children}
    </p>
  );
}

function QuoteButton({ className = "" }: { className?: string }) {
  return (
    <a href="#contact" className={`inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110 ${className}`}>
      Demander un devis <ArrowRight className="h-4 w-4" />
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink-foreground/10 bg-ink/85 text-ink-foreground backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded bg-primary text-sm text-primary-foreground">NC</span>
          NC Works
        </a>
        <nav className="hidden items-center gap-8 text-sm text-ink-muted md:flex">
          {nav.map(([l, h]) => <a key={h} href={h} className="hover:text-ink-foreground">{l}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={`tel:${PHONE}`} aria-label="Appeler" className="flex h-10 w-10 items-center justify-center rounded-md border border-ink-foreground/20 md:hidden">
            <Phone className="h-4 w-4" />
          </a>
          <QuoteButton className="hidden !py-2.5 md:inline-flex" />
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="flex h-10 w-10 items-center justify-center md:hidden">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-ink-foreground/10 px-5 py-4 md:hidden">
          {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block py-3 text-base">{l}</a>)}
          <QuoteButton className="mt-3 w-full" />
        </div>
      )}
    </header>
  );
}

function Focus({ id, img, eyebrow, title, text, items, reverse, accent }: {
  id?: string; img: string; eyebrow: string; title: string; text: string; items: string[]; reverse?: boolean; accent?: boolean;
}) {
  return (
    <div id={id} className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:gap-16 md:py-24">
      <div className={`relative ${reverse ? "md:order-2" : ""}`}>
        <img src={img} alt={title} loading="lazy" width={1280} height={960} className="aspect-[4/3] w-full rounded-lg object-cover" />
        <div className={`absolute -bottom-3 left-6 h-1.5 w-24 ${accent ? "bg-accent" : "bg-primary"}`} />
      </div>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{title}</h3>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{text}</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {items.map((i) => (
            <li key={i} className="flex items-center gap-3 rounded-md border border-border bg-card px-4 py-3 text-sm font-medium">
              <Check className={`h-4 w-4 ${accent ? "text-accent" : "text-primary"}`} /> {i}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    toast.success("Merci, votre demande a bien été enregistrée.");
    e.currentTarget.reset();
  };
  const field = "w-full rounded-md border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/30";
  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-xl border border-border bg-card p-6 shadow-sm md:p-8 sm:grid-cols-2">
      <input required name="nom" placeholder="Nom *" className={field} maxLength={100} />
      <input name="societe" placeholder="Société" className={field} maxLength={100} />
      <input required name="tel" type="tel" placeholder="Téléphone *" className={field} maxLength={30} />
      <input required name="email" type="email" placeholder="Email *" className={field} maxLength={255} />
      <select required name="domaine" defaultValue="" className={`${field} sm:col-span-2`}>
        <option value="" disabled>Domaine du projet *</option>
        <option>Climatisation / ventilation</option>
        <option>Chauffage</option>
        <option>Traitement d'air</option>
        <option>Plomberie / sanitaire</option>
        <option>Protection incendie / désenfumage / extinction</option>
        <option>Piscine / filtration / cascade</option>
        <option>Projet multi-lots / autre</option>
      </select>
      <textarea required name="message" rows={4} placeholder="Votre message *" className={`${field} sm:col-span-2`} maxLength={2000} />
      <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground hover:brightness-110 sm:col-span-2">
        Envoyer ma demande de devis <ArrowRight className="h-4 w-4" />
      </button>
      {sent && <p className="text-sm text-muted-foreground sm:col-span-2">Pour une réponse plus rapide, vous pouvez aussi appeler le {PHONE_LABEL}.</p>}
    </form>
  );
}

function Index() {
  return (
    <div id="top" className="font-sans">
      <Header />

      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-ink text-ink-foreground">
        <img src={hero} alt="Bâtiment moderne à Casablanca et ses installations techniques" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-32 md:pb-28">
          <Eyebrow dark>Casablanca · Depuis 2018</Eyebrow>
          <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            Installations techniques pour des bâtiments plus <span className="text-primary">confortables</span> et plus <span className="text-accent">sûrs</span>.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-muted md:text-xl">
            Confort climatique, fluides, traitement d'air et sécurité incendie : NC Works réunit plusieurs métiers techniques du bâtiment au sein d'une même entreprise.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <QuoteButton />
            <a href={`tel:${PHONE}`} className="inline-flex items-center justify-center gap-2 rounded-md border border-ink-foreground/25 px-5 py-3 text-sm font-semibold hover:bg-ink-foreground/10">
              <Phone className="h-4 w-4" /> Appeler {PHONE_LABEL}
            </a>
          </div>
        </div>
      </section>

      {/* Reassurance */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-border px-5 md:grid-cols-5 md:divide-x">
          {["Depuis 2018", "HVAC", "Fluides & sanitaire", "Protection incendie", "Traitement d'air"].map((t, i) => (
            <div key={t} className={`py-6 text-center font-display text-sm font-semibold md:text-base ${i === 0 ? "col-span-2 md:col-span-1" : ""}`}>{t}</div>
          ))}
        </div>
      </section>

      {/* Intro */}
      <section id="apropos" className="mx-auto max-w-7xl px-5 py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <Eyebrow>À propos</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">Une entreprise, plusieurs expertises techniques.</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>Créée en 2018 et basée à Casablanca, <strong className="text-foreground">NC Works</strong> est spécialisée dans les installations techniques du bâtiment.</p>
            <p>Son activité couvre la climatisation, la ventilation, le chauffage, la plomberie et le sanitaire, la protection contre l'incendie, le désenfumage, l'extinction automatique, le traitement d'air ainsi que la filtration de piscine et les cascades.</p>
            <p>Une approche multidisciplinaire qui permet d'aborder les différents systèmes d'un bâtiment de manière cohérente.</p>
          </div>
        </div>
      </section>

      {/* Poles */}
      <section id="expertises" className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <Eyebrow>Expertises</Eyebrow>
          <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight md:text-5xl">Quatre pôles d'expertise.</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {poles.map(({ icon: Icon, title, items, tone }, i) => (
              <div key={title} className="group flex flex-col rounded-lg border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <Icon className={`h-8 w-8 ${tone}`} strokeWidth={1.5} />
                  <span className="font-display text-sm text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-8 font-display text-xl font-semibold">{title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {items.map((it) => <li key={it} className="flex gap-2"><span className="mt-2 h-1 w-1 rounded-full bg-foreground/40" />{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coordinated */}
      <section className="grid-lines relative overflow-hidden bg-ink py-20 text-ink-foreground md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2">
          <div>
            <Eyebrow dark>Approche</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">Plusieurs métiers techniques. Une approche coordonnée.</h2>
            <p className="mt-6 text-lg text-ink-muted">Dans un bâtiment, les réseaux d'air, d'eau et de sécurité incendie cohabitent. Réunir ces métiers chez un même interlocuteur facilite la cohérence entre les différents lots techniques.</p>
            <div className="mt-10 space-y-4">
              {[
                ["bg-primary", "Air : climatisation, ventilation, chauffage, traitement d'air"],
                ["bg-ink-muted", "Eau : plomberie, sanitaire, piscine et cascade"],
                ["bg-accent", "Sécurité : PCI, désenfumage, extinction automatique"],
              ].map(([c, t]) => (
                <div key={t} className="flex items-center gap-4 border-b border-ink-foreground/10 pb-4">
                  <span className={`h-2.5 w-8 rounded-full ${c}`} /> <span>{t}</span>
                </div>
              ))}
            </div>
          </div>
          <img src={building} alt="Illustration des systèmes techniques d'un bâtiment" loading="lazy" width={1280} height={1280} className="w-full rounded-lg" />
        </div>
      </section>

      {/* Focus */}
      <section id="solutions" className="py-8">
        <Focus img={hvac} eyebrow="Focus · HVAC & traitement d'air" title="Confort climatique et qualité de l'air."
          text="Climatisation, ventilation, chauffage et traitement d'air : des installations qui participent au confort des occupants tout au long de l'année."
          items={["Climatisation", "Ventilation", "Chauffage", "Traitement d'air"]} />
        <Focus img={fire} reverse accent eyebrow="Focus · Protection incendie" title="La sécurité incendie au cœur du bâtiment."
          text="Protection contre l'incendie, désenfumage et extinction automatique : des systèmes essentiels pour la sécurité des personnes et des biens."
          items={["Protection contre l'incendie (PCI)", "Désenfumage", "Extinction automatique"]} />
        <Focus img={plumbing} eyebrow="Focus · Plomberie & sanitaire" title="Des réseaux de fluides fiables."
          text="Plomberie et sanitaire : les réseaux d'eau qui assurent le bon fonctionnement quotidien du bâtiment."
          items={["Plomberie", "Sanitaire"]} />
      </section>

      {/* Pool */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img src={pool} alt="Piscine avec cascade" loading="lazy" width={1600} height={912} className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 md:py-32">
          <div className="max-w-xl">
            <Eyebrow dark>Piscine & solutions aquatiques</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">Filtration de piscine et cascades.</h2>
            <p className="mt-5 text-lg text-ink-muted">NC Works intervient également sur la filtration de piscine et la réalisation de cascades.</p>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:py-28">
        <Eyebrow>Pourquoi NC Works ?</Eyebrow>
        <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight md:text-5xl">Les bonnes raisons de nous consulter.</h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {[
            [Layers, "Expertise multidisciplinaire", "Confort climatique, fluides, traitement d'air et sécurité incendie."],
            [Compass, "Offre diversifiée", "Des installations techniques variées, jusqu'à la piscine et la cascade."],
            [MapPin, "Implantation à Casablanca", "Une entreprise basée au cœur de Casablanca."],
            [CalendarCheck, "Depuis 2018", "Une activité dans les installations techniques depuis 2018."],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof Layers;
            return (
              <div key={t as string} className="bg-card p-7">
                <I className="h-7 w-7 text-primary" strokeWidth={1.5} />
                <h3 className="mt-6 font-display text-lg font-semibold">{t as string}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d as string}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <Eyebrow>Processus</Eyebrow>
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">Comment se déroule un premier contact.</h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {[
              ["Prise de contact", "Vous nous contactez par téléphone ou via le formulaire."],
              ["Échange sur le besoin", "Nous discutons de votre projet et de son contexte."],
              ["Proposition", "Vous recevez une réponse adaptée à votre demande."],
              ["Réalisation", "Le projet avance selon les modalités convenues ensemble."],
            ].map(([t, d], i) => (
              <li key={t} className="relative border-t-2 border-primary pt-6">
                <span className="font-display text-4xl font-semibold text-primary/30">0{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="grid-lines bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">Un projet technique à étudier ?</h2>
            <p className="mt-4 text-lg text-ink-muted">Parlez-nous de votre bâtiment et de vos besoins.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <QuoteButton />
            <a href={`tel:${PHONE}`} className="inline-flex items-center justify-center gap-2 rounded-md border border-ink-foreground/25 px-5 py-3 text-sm font-semibold hover:bg-ink-foreground/10">
              <Phone className="h-4 w-4" /> Nous contacter
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-5 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-[1fr_1.5fr]">
          <div>
            <Eyebrow>Contact</Eyebrow>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">Demander un devis</h2>
            <p className="mt-4 text-muted-foreground">Décrivez votre projet en quelques lignes, nous reviendrons vers vous.</p>
            <div className="mt-10 space-y-6">
              <a href={`tel:${PHONE}`} className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 text-primary" />
                <div><p className="text-sm text-muted-foreground">Téléphone</p><p className="font-display text-lg font-semibold">{PHONE_LABEL}</p></div>
              </a>
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 text-primary" />
                <div><p className="text-sm text-muted-foreground">Adresse</p><p className="font-medium">{ADDRESS}</p></div>
              </div>
              <div className="flex gap-4">
                <Building2 className="mt-1 h-5 w-5 text-primary" />
                <div><p className="text-sm text-muted-foreground">Entreprise</p><p className="font-medium">NC Works · depuis 2018</p></div>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className="bg-ink text-ink-muted">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 text-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-base font-semibold text-ink-foreground">NC Works</p>
            <p className="mt-1">Installations techniques du bâtiment · Casablanca</p>
          </div>
          <nav className="flex flex-wrap gap-6">
            {nav.map(([l, h]) => <a key={h} href={h} className="hover:text-ink-foreground">{l}</a>)}
          </nav>
          <p>© {new Date().getFullYear()} NC Works</p>
        </div>
      </footer>

      <ChatBot />
    </div>
  );
}
