# Checklist del sito: TripTailor

Controllo del 23 dicembre 2026 sulla checklist universale di Christian. Qui ci sono solo le voci che
riguardano questo sito. La parte legale (⚖️) è un orientamento, non una consulenza, e non certifica
che il sito sia a norma.

**Esiti:** ✅ fatto · 🔧 da fare · 👤 serve Christian (conto, dato o decisione che il codice non può dare).
«Online» vuol dire controllato su https://trip-tailor-ten.vercel.app, «in locale» sulla build di
produzione di questo ramo.

## 1. Etichette

| Etichetta | Vale? | Perché |
|---|---|---|
| `TUTTI`, `SEO` | sì | sito pubblico, `app/sitemap.ts` |
| `BACKEND` | sì | quattro route in `app/api/` |
| `AI` | sì | Google Gemini, `lib/gemini-client.ts` |
| `DATI` | sì | i form di `/crea` e `/scopri` |
| `TRACCIA` | no | Vercel Analytics non usa cookie, conta in forma aggregata e scarta l'identificativo dopo 24 ore ([documentazione](https://vercel.com/docs/analytics/privacy-policy)); `components/site-analytics.tsx` toglie anche la query dall'indirizzo |
| `ESTERNI` | no, per il browser | la pagina non carica nulla da altri domini (CSP in `next.config.ts`). LocationIQ, Open-Meteo e overpass.ch li chiama il server: contano per la privacy, non per il blocco dei cookie |
| `IVA`, `SOCIETA` | 👤 da confermare | il codice non può dirlo |
| `ACCOUNT`, `VENDITA`, `PRODOTTI`, `EMAIL`, `NEWSLETTER`, `UTENTI`, `CMS`, `LINGUE`, `MIGRAZIONE` | no | funzioni assenti |

## 2. Prima di iniziare

| | Voce | Esito | Prova o prossimo passo |
|---|---|---|---|
| 🔴 | Obiettivo unico | ✅ | creare un itinerario; `/scopri` porta allo stesso punto |
| 🔴 | Dominio intestato a te | 👤 | oggi è un sottodominio di Vercel; decidere se serve un dominio proprio |
| 🔴 | Nome verificato | 👤 | cercare «TripTailor» nelle banche dati dei marchi (UIBM, EUIPO) |
| 🔴 | Inventario di dati e servizi | ✅ | tabella qui sotto |
| 🔴 | Meno dati possibile | ✅ | nessun nome, email o telefono; età e tipo dei viaggiatori servono all'itinerario |
| 🟡 | Accessi documentati | 👤 | GitHub, Vercel, Google, LocationIQ, overpass.ch in un password manager |

**Inventario**

| Servizio | Cosa riceve | Da dove |
|---|---|---|
| Google Gemini | i dati inseriti nei due form | server |
| LocationIQ | destinazione e città di partenza, anche mentre si scrivono; le tappe della cena | server |
| Open-Meteo | coordinate e date | server |
| overpass.ch | coordinate della zona | server |
| Vercel | richieste al sito e statistiche aggregate | hosting |
| `sessionStorage` | itinerario o proposte in corso | resta nel browser, finisce con la scheda |

## 3. GDPR, privacy e cookie

| | Voce | Esito | Prova o prossimo passo |
|---|---|---|---|
| ⚖️🔴 | Titolare | ✅ | nome e contatto in `/privacy` |
| ⚖️🔴 | Base giuridica per ogni finalità | ✅ | indicata per ogni finalità in `/privacy` |
| ⚖️🔴 | Principi (art. 5) | ✅ | raccolta minima, nessun database; finalità e tempi scritti in `/privacy` |
| ⚖️🔴 | Privacy by design | ✅ | nessun account, nessuna conservazione sui nostri server, query esclusa dalle statistiche |
| ⚖️🔴 | Dati particolari | ✅ | non sono richiesti; `/privacy` chiede di non scriverli nei campi liberi |
| ⚖️🔴 | Informativa | ✅ | completa in `app/privacy/page.tsx`, breve nel footer; non è stata rivista da un legale |
| ⚖️🔴 | Link vicino a ogni form | ✅ | `components/privacy-note.tsx` sotto entrambi i bottoni |
| ⚖️🔴 | Minori | ✅ | l'età di un bambino è un dato del viaggio; il sito non si rivolge a minori |
| ⚖️🟡 | Procedura e contatto per le richieste | ✅ | email in `/privacy`; Christian risponde entro un mese |
| ⚖️🟡 | Saper eseguire i diritti | ✅ | da noi non c'è un archivio da cercare; per il resto si scrive ai fornitori |
| ⚖️🔴 | Contratti coi fornitori (DPA) | 👤 | Vercel, Google, LocationIQ, overpass.ch, Open-Meteo |
| ⚖️🟡 | Dati fuori dallo Spazio economico europeo | 👤 | descritti in `/privacy`; verificare le garanzie nei DPA |
| ⚖️🟡 | Registro dei trattamenti | 👤 | l'inventario qui sopra è la base |
| ⚖️🔴 | Misure di sicurezza | ✅ | vedi la sezione 6 |
| ⚖️🟡 | Violazioni dei dati | 👤 | decidere chi controlla e chi avvisa (Garante entro 72 ore) |
| ⚖️🟡 | Cancellazione automatica | ✅ | nessun database; `sessionStorage` si svuota con la scheda. I log di Vercel seguono i suoi tempi |
| ⚖️🔴 | Cookie tecnici citati nell'informativa | ✅ | nessun cookie nostro; `sessionStorage` è citato in `/privacy` |
| ⚖️🔴 | Analytics senza banner | ✅ | condizioni verificate nella documentazione di Vercel (vedi `TRACCIA`) |
| ⚖️🔴 | Font ospitati sul proprio server | ✅ | `next/font` li serve dal sito; quelli del PDF sono in `public/fonts` |

## 4. Altri obblighi

| | Voce | Esito | Prova o prossimo passo |
|---|---|---|---|
| ⚖️🔴 | Partita IVA, dati societari, contatti | 👤 | solo se il sito rientra in un'attività: dirlo e si aggiungono al footer |
| ⚖️🔴 | Licenze | ✅ | crediti a Open-Meteo, OpenStreetMap, LocationIQ e world-countries nel footer e sotto l'itinerario; LocationIQ anche sotto i form, clima e paese anche nel PDF (**corretto ora**); licenza dei font in `public/fonts/OFL.txt` |
| ⚖️🔴 | Persone riconoscibili | ✅ | nessuna foto né testimonianza |
| ⚖️🔴 | AI: avviso sul chatbot | ✅ | nessun chatbot; il sito dice che itinerari e stime sono dell'AI |
| ⚖️🔴 | AI: deepfake e testi pubblici | ✅ | nessuno |
| ⚖️🔴 | AI: privacy col fornitore | 👤 | Gemini è nominato in `/privacy`, nel footer e sotto i form; ricontrollare piano e uso dei dati |
| 🔴 | AI: limiti tecnici | 👤 | limiti di lunghezza, risposte validate e nessun accesso ad altri dati: fatto; confermare il tetto di spesa |
| 🟢 | Termini d'uso | 👤 | facoltativi |

## 6. Sicurezza

| | Voce | Esito | Prova o prossimo passo |
|---|---|---|---|
| 🔴 | HTTPS forzato | ✅ | online: `http://` risponde 308, HSTS attivo |
| 🔴 | 2FA | 👤 | GitHub, Vercel, Google, email |
| 🔴 | Nessun segreto nel frontend o su Git | ✅ | nessuna chiave nella storia di Git, nessuna variabile `NEXT_PUBLIC_` |
| 🔴 | File riservati | ✅ | online: `.env` e `.git` rispondono 404 |
| 🟡 | Header di sicurezza | ✅ | `next.config.ts`, verificati online |
| 🟡 | Dipendenze | 👤 | quattro pacchetti aggiornati, `npm audit --omit=dev` a 0 (**corretto ora**); confermare gli avvisi automatici su GitHub |
| 🔴 | Validazione lato server | ✅ | zod nelle tre route POST, lunghezza minima e massima nell'autocompletamento |
| 🔴 | SQL injection, database esposto, permessi per utente | ✅ | non c'è database e non ci sono dati di utenti da separare |
| 🔴 | XSS | ✅ | testo reso da React; nessun HTML dell'utente o del modello |
| 🔴 | Rate limiting | 👤 | decisione di Christian |
| 🔴 | CORS, debug, stack trace | ✅ | online: nessuna apertura CORS sulle API; errori con soli codici (`lib/generate-itinerary-errors.ts`) |
| 🔴 | URL forniti dagli utenti (SSRF) | ✅ | il server chiama solo indirizzi fissi |
| 🔴 | Antispam | ✅ | non serve: i form non spediscono messaggi a nessuno |
| 🔴 | Backup | ✅ | il codice è su GitHub e non ci sono dati da salvare |
| 🟡 | Piano per gli incidenti | 👤 | primo passo pronto: Instant Rollback di Vercel; scrivere chi fa cosa |
| 🟡 | Log | ✅ | errori senza destinazione né chiavi |

## 7. Email

| | Voce | Esito | Prova o prossimo passo |
|---|---|---|---|
| 🟡 | SPF e DMARC se il dominio non invia email | 👤 | su `vercel.app` il DNS non è nostro; da fare se arriva un dominio proprio |

## 8. Accessibilità e usabilità

| | Voce | Esito | Prova o prossimo passo |
|---|---|---|---|
| 🔴 | Telefono | ✅ | in locale a 375 px senza scorrimento orizzontale; generazione e PDF provati su iPhone vero il 30-11-2026. Le aggiunte di oggi solo a larghezza telefono |
| 🔴 | Tastiera e focus | ✅ | bordo e alone sui campi, contorno pieno sui bottoni (`components/ui/`) |
| 🔴 | Contrasto | ✅ | misurato, vedi `docs/audit/B-accessibilita.md` e `CLAUDE.md` |
| 🔴 | Testo alternativo | ✅ | nessuna immagine nelle pagine, icone decorative |
| 🔴 | HTML semantico | ✅ | un solo `h1` nella landing; `button` e `a` secondo la funzione |
| 🔴 | Lingua | ✅ | `lang="it"` in `app/layout.tsx` |
| 🔴 | Form | ✅ | nomi accessibili, errori vicino al campo, risultato nella stessa pagina. Nessun dato personale da completare con `autocomplete` |
| 🟡 | Zoom 200% | ✅ | in locale, 640 px sulle tre pagine: niente scorrimento orizzontale |
| 🟡 | Non solo colore | ✅ | errori e stati hanno sempre un testo |
| 🟡 | Animazioni ridotte | ✅ | `MotionConfig` in `app/page.tsx`; il nastro si può fermare |
| 🟡 | Una call to action principale | ✅ | «Crea il tuo itinerario» |
| 🟡 | Pagina 404 | ✅ | `app/not-found.tsx` |
| 🟡 | Stati previsti | ✅ | caricamento, errore e nessun risultato nei due flussi |
| 🟡 | Testi riletti | ✅ | nessun testo segnaposto |

## 9. Prestazioni

| | Voce | Esito | Prova o prossimo passo |
|---|---|---|---|
| 🟡 | Immagini e lazy loading | ✅ | nessuna immagine nelle pagine |
| 🟡 | Core Web Vitals | 🔧 | in locale LCP 1,2 s e CLS 0; manca la misura su rete reale (PageSpeed Insights oggi rispondeva 429) |
| 🟡 | Font | ✅ | `next/font`: WOFF2 e `swap` |
| 🟡 | JavaScript ridotto | ✅ | nessuna dipendenza inutilizzata; circa 326 KB sulla home in locale |
| 🟡 | Cache e compressione | ✅ | online: Brotli |
| 🟢 | CDN | ✅ | quella di Vercel |

## 10. SEO e condivisione

| | Voce | Esito | Prova o prossimo passo |
|---|---|---|---|
| 🔴 | `noindex` assente in produzione | ✅ | verificato online |
| 🟡 | Title e description | ✅ | propri per `/`, `/crea`, `/scopri` e `/privacy` |
| 🟡 | Sitemap e robots.txt | ✅ | `app/sitemap.ts`, `app/robots.ts` |
| 🟡 | URL e canonical | ✅ | verificati online |
| 🟡 | Google Search Console | 👤 | tag di verifica in `app/layout.tsx`; premere Verifica e inviare la sitemap |
| 🟡 | Leggibile senza JavaScript | ✅ | i testi della landing sono nell'HTML servito |
| 🟡 | Anteprima social e favicon | ✅ | Open Graph 1200×630; la favicon era quella predefinita di Next.js, ora è del sito, con l'icona per iPhone (**corretto ora**) |
| 🟡 | Link rotti | ✅ | pagine del sito controllate online |
| 🟢 | Dati strutturati | 🔧 | rinviati: nessuna scheda adatta oggi |
| 🟢 | Crawler AI | 👤 | oggi sono ammessi; decidere se va bene |
| 🟢 | Analytics solo se si guardano | 👤 | se le statistiche non servono, si tolgono |

## 11. Pubblicazione

| | Voce | Esito | Prova o prossimo passo |
|---|---|---|---|
| 🔴 | Ambiente di prova | ✅ | anteprime di Vercel, non indicizzate; nessun dato reale |
| 🔴 | Git e ritorno indietro | ✅ | tag prima delle funzionalità nuove, Instant Rollback |
| 🔴 | Chrome, Safari e Firefox | ✅ | tre motori con Playwright e iPhone vero il 30-11-2026; le modifiche di oggi solo in Chromium |
| 🔴 | Form provati in produzione | 🔧 | ultima prova il 30-11-2026; ripetere dopo aver pubblicato questo ramo |
| 🟡 | Test automatici | ✅ | 630 test, `npm test` |
| 🔴 | Tetti di spesa e avvisi | 👤 | Google e Vercel |

## 12. Dopo il lancio

| Frequenza | Voce | Esito |
|---|---|---|
| Continuo | Controllo che il sito risponda | 👤 scegliere un servizio |
| Continuo | Errori | 👤 per ora si leggono nei log di Vercel |
| Ogni settimana | Aggiornamenti di sicurezza | 👤 `npm audit --omit=dev` |
| Ogni mese | Prova dei due form, Search Console, link | 👤 |
| Ogni 3 mesi | Ripristino di un backup | ✅ nessun dato da ripristinare |
| Ogni 6 mesi | Servizi esterni, informativa, accessi | 👤 ripartire dall'inventario |
| Ogni anno | Dominio, licenze, novità normative | 👤 |
