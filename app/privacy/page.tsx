import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { OG_IMAGE } from "@/lib/site-metadata";

const TITLE = "Informativa sulla privacy";
const DESCRIPTION =
  "Quali dati usa TripTailor, a chi li invia, per quanto tempo restano e quali sono i tuoi diritti.";
const EMAIL = "christianpetrone03@gmail.com";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: `${TITLE} — TripTailor`,
    description: DESCRIPTION,
    url: "/privacy",
    siteName: "TripTailor",
    locale: "it_IT",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} — TripTailor`,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const FORNITORI = [
  {
    nome: "Google (Gemini)",
    href: "https://policies.google.com/privacy?hl=it",
    testo:
      "crea itinerari, proposte e consigli sulla cena. Riceve ciò che scrivi nei form: destinazione o città di partenza, date, orari, età di chi viaggia, budget e note. Google dichiara di conservare richieste e risposte per 55 giorni, per individuare gli abusi.",
  },
  {
    nome: "LocationIQ (Unwired Labs, India)",
    href: "https://locationiq.com/privacy",
    testo:
      "suggerisce e localizza i luoghi. Riceve la destinazione o la città di partenza già mentre la scrivi, e poi i nomi di alcune tappe. Non indica per quanto conserva le richieste.",
  },
  {
    nome: "Open-Meteo (Svizzera)",
    href: "https://open-meteo.com/en/terms",
    testo: "fornisce le medie del clima. Riceve le coordinate della destinazione e il periodo.",
  },
  {
    nome: "overpass.ch",
    href: "https://overpass.ch/",
    testo: "trova i ristoranti. Riceve solo le coordinate della zona.",
  },
  {
    nome: "Vercel (Stati Uniti)",
    href: "https://vercel.com/legal/privacy-policy",
    testo:
      "ospita il sito e ne conta le visite. Riceve i dati tecnici della connessione, come l'indirizzo IP e il tipo di browser, e l'indirizzo della pagina richiesta, che può contenere destinazione, date, budget ed età.",
  },
];

function Sezione({ titolo, children }: { titolo: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold text-primary">{titolo}</h2>
      <div className="mt-2 flex flex-col gap-3">{children}</div>
    </section>
  );
}

function Esterno({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
      {children}
    </a>
  );
}

function Email() {
  return (
    <a href={`mailto:${EMAIL}`} className="break-words underline underline-offset-4">
      {EMAIL}
    </a>
  );
}

export default function Privacy() {
  return (
    <div className="min-h-screen bg-secondary">
      <header className="sticky top-0 z-20 bg-secondary">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-4 py-5 sm:px-0">
          <Link
            href="/"
            className="relative font-display text-sm font-[725] tracking-[0.15em] whitespace-nowrap text-primary uppercase transition-opacity after:absolute after:-inset-x-2 after:-inset-y-2 after:rounded-full after:content-[''] hover:opacity-70"
          >
            TripTailor
          </Link>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-3 text-sm font-medium text-primary sm:py-2 transition-colors hover:border-primary hover:bg-accent"
          >
            <ArrowLeft className="size-4 motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5" />
            Home
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-2xl px-4 pb-16 sm:px-0">
        <article className="rounded-lg border border-border bg-background p-5 text-foreground sm:p-8">
          <h1 className="font-display text-3xl font-[725] tracking-[-0.015em] text-primary uppercase">
            {TITLE}
          </h1>
          <p className="mt-3">
            TripTailor non ha account né un proprio database: ciò che scrivi serve a preparare la
            risposta e non viene archiviato da noi. Per farlo, però, alcuni dati passano ad altri
            servizi. Qui trovi quali.
          </p>

          <Sezione titolo="Chi è responsabile dei dati">
            <p>
              Il titolare del trattamento è Guido Christian Petrone, che gestisce TripTailor come
              progetto personale. Per qualsiasi richiesta: <Email />.
            </p>
          </Sezione>

          <Sezione titolo="Quali dati usiamo e perché">
            <ul className="flex list-disc flex-col gap-2 pl-5">
              <li>
                <strong>Ciò che scrivi nei form</strong>, per preparare l&apos;itinerario o le proposte
                che chiedi. Base giuridica: fornire il servizio richiesto (art. 6.1.b del GDPR).
              </li>
              <li>
                <strong>Dati tecnici della connessione</strong>, per far funzionare il sito, tenerlo
                sicuro e correggere gli errori. Base giuridica: legittimo interesse (art. 6.1.f).
              </li>
              <li>
                <strong>Statistiche sulle visite</strong>, come pagina vista, sito di provenienza,
                area geografica, browser e dispositivo, per capire quali pagine sono usate. Base
                giuridica: legittimo interesse (art. 6.1.f). Destinazione, date, budget ed età vengono
                tolti dall&apos;indirizzo prima del conteggio.
              </li>
            </ul>
            <p>
              Non sei obbligato a fornire i dati, ma senza quelli richiesti dal form non possiamo
              preparare la risposta. Nei campi liberi non scrivere nomi, contatti, informazioni sulla
              salute o altri dati delicati, tuoi o di chi viaggia con te.
            </p>
            <p>
              Le risposte sono generate da un&apos;intelligenza artificiale: sono suggerimenti di
              viaggio e non producono decisioni con effetti legali su di te.
            </p>
          </Sezione>

          <Sezione titolo="A chi vanno">
            <ul className="flex list-disc flex-col gap-2 pl-5">
              {FORNITORI.map((f) => (
                <li key={f.nome}>
                  <Esterno href={f.href}>{f.nome}</Esterno>: {f.testo}
                </li>
              ))}
            </ul>
            <p>
              Google, LocationIQ, Open-Meteo e overpass.ch li contatta il nostro server: non ricevono
              da noi il tuo indirizzo IP. Non vendiamo dati e non facciamo pubblicità.
            </p>
          </Sezione>

          <Sezione titolo="Dati fuori dall'Unione europea">
            <p>
              Alcuni di questi servizi si trovano, o possono trattare i dati, fuori dallo Spazio
              economico europeo. Google e Vercel dichiarano di aderire al Data Privacy Framework fra
              Unione europea e Stati Uniti; la Svizzera è coperta da una decisione di adeguatezza della
              Commissione europea. Per l&apos;India non esiste una decisione di questo tipo: a LocationIQ
              inviamo solo nomi di luoghi, senza dati che dicano chi sei.
            </p>
          </Sezione>

          <Sezione titolo="Per quanto tempo restano">
            <ul className="flex list-disc flex-col gap-2 pl-5">
              <li>
                <strong>Da noi</strong>: non conserviamo ciò che scrivi né gli itinerari.
              </li>
              <li>
                <strong>Nel tuo browser</strong>: l&apos;ultimo itinerario e l&apos;ultima ricerca restano
                nella memoria della scheda (<code>sessionStorage</code>), così non li perdi ricaricando
                la pagina. Si cancellano quando chiudi la scheda.
              </li>
              <li>
                <strong>Nei registri tecnici</strong>: quelli che possiamo consultare su Vercel durano
                circa un&apos;ora.
              </li>
              <li>
                <strong>Nelle statistiche</strong>: Vercel riconosce una visita con un codice che scarta
                dopo 24 ore; a noi restano solo conteggi complessivi.
              </li>
              <li>
                <strong>Presso gli altri servizi</strong>: valgono i loro tempi, indicati sopra quando
                li dichiarano.
              </li>
            </ul>
          </Sezione>

          <Sezione titolo="Cookie">
            <p>
              TripTailor non usa cookie, né tecnici né di profilazione. La memoria della scheda serve
              solo a farti ritrovare il tuo lavoro: per questo non vedi un banner.
            </p>
          </Sezione>

          <Sezione titolo="I tuoi diritti">
            <p>
              Puoi chiedere di accedere ai tuoi dati, correggerli, cancellarli, limitarne l&apos;uso o
              riceverli in un formato riutilizzabile, e opporti ai trattamenti basati sul legittimo
              interesse. Scrivi a <Email />: rispondiamo entro un mese. Poiché non archiviamo ciò che
              scrivi, spesso non avremo dati da cui riconoscerti.
            </p>
            <p>
              Puoi anche presentare un reclamo al{" "}
              <Esterno href="https://www.garanteprivacy.it/">
                Garante per la protezione dei dati personali
              </Esterno>
              .
            </p>
          </Sezione>

          <p className="mt-8 border-t border-border pt-4 text-sm text-muted-foreground">
            Ultimo aggiornamento: 23 dicembre 2026.
          </p>
        </article>
      </main>
    </div>
  );
}
