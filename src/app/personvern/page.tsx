import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Personvernerklæring',
  description:
    'Les hvordan DugnadPluss behandler personopplysninger ved dugnadsbestillinger, barnas salgssider og innlogging på Min side i samsvar med GDPR.',
};

export default function PersonvernPage() {
  return (
    <main id="hovedinnhold" className="bg-[#F8FAFC] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1.5 text-xs font-bold text-[#1D4ED8]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>GDPR og personopplysningsloven</span>
          </div>

          <h1 className="mt-4 font-[family-name:var(--font-plus-jakarta)] text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Personvernerklæring for DugnadPluss
          </h1>
          <p className="mt-3 text-sm text-[#475569]">
            Sist oppdatert: 2026 · Gjelder bruk av dugnadstjenesten DugnadPluss.
          </p>

          <div className="mt-8 space-y-8 text-base leading-relaxed text-[#334155]">
            <section className="space-y-2.5">
              <h2 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#0F172A]">
                1. Behandlingsansvarlig og kontakt
              </h2>
              <p>
                DugnadPluss er behandlingsansvarlig for personopplysningene som samles
                inn via denne nettsiden. Dersom du har spørsmål om hvordan vi behandler
                personopplysninger eller ønsker å benytte deg av dine rettigheter, kan du
                kontakte oss på{' '}
                <a
                  href="mailto:hei@dugnadpluss.no"
                  className="font-semibold text-[#1D4ED8] underline"
                >
                  hei@dugnadpluss.no
                </a>
                .
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#0F172A]">
                2. Hvilke opplysninger vi behandler og hvorfor
              </h2>
              <ul className="list-disc space-y-2.5 pl-5">
                <li>
                  <strong className="text-[#0F172A]">
                    Oppstartsforespørsler (/kom-i-gang):
                  </strong>{' '}
                  Når en lagleder eller foreldrekontakt melder interesse for dugnad,
                  lagrer vi lagnavn, kontaktpersonens navn, e-postadresse, telefonnummer,
                  antall deltakere, ønsket sparemål og eventuell melding. Formålet er å
                  opprette og følge opp dugnadsavtalen (GDPR artikkel 6 nr. 1 bokstav b).
                </li>
                <li>
                  <strong className="text-[#0F172A]">
                    Bestillinger via barnas salgssider (/selger/[slug]) og dørsalg:
                  </strong>{' '}
                  Når støttespillere bestiller varer via en salgsside (eller foreldre
                  registrerer manuelt dørsalg på Min side), behandler vi kjøpers navn,
                  e-postadresse, telefonnummer, eventuell leveringsmerknad og valgte
                  produkter. Opplysningene brukes utelukkende til å levere varene,
                  beregne lagets og deltakerens fortjeneste og håndtere oppgjør (GDPR
                  artikkel 6 nr. 1 bokstav b og f).
                </li>
                <li>
                  <strong className="text-[#0F172A]">
                    Innlogging og lagportal (/min-side):
                  </strong>{' '}
                  For lagledere og foreldre/deltakere med konto behandles navn, barnets
                  visningsnavn, e-postadresse, rolle i laget, personlig hilsen og
                  salgsstatistikk. Passord lagres utelukkende som en kryptografisk
                  enveis-hash (scrypt med tilfeldig salt) og kan aldri leses i klartekst.
                </li>
              </ul>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#0F172A]">
                3. Informasjonskapsler (cookies) og sporing
              </h2>
              <p>
                DugnadPluss bruker <strong>kun én teknisk nødvendig</strong>{' '}
                informasjonskapsel (<code className="rounded bg-[#EFF6FF] px-1.5 py-0.5 text-sm text-[#1D4ED8]">dugnadpluss_session</code>
                ) når du logger inn på Min side. Denne er merket med{' '}
                <code className="rounded bg-[#EFF6FF] px-1.5 py-0.5 text-sm text-[#1D4ED8]">HttpOnly</code>{' '}
                og{' '}
                <code className="rounded bg-[#EFF6FF] px-1.5 py-0.5 text-sm text-[#1D4ED8]">SameSite=Lax</code>{' '}
                for å beskytte innloggingen mot misbruk.
              </p>
              <p>
                Vi bruker <strong>ingen</strong> tredjeparts analyse- eller
                reklamecookies, ingen pikselsporing og ingen deling av besøksdata med
                annonsenettverk.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#0F172A]">
                4. Tilgang, deling og lagringstid
              </h2>
              <p>
                Bestillingsopplysninger knyttet til et enkelt barn er kun tilgjengelige
                for den innloggede deltakeren og lagets autoriserte lagleder på Min side.
                Offentlige lagsider og barnas salgssider viser aldri kjøperes navn,
                telefonnummer eller e-postadresser — kun samlet salgsbeløp, antall pakker
                og fremgang mot sparemålet.
              </p>
              <p>
                Personopplysninger slettes eller anonymiseres når dugnaden er avsluttet og
                nødvendig oppgjør og bokføringsplikt etter norsk lov er oppfylt.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#0F172A]">
                5. Dine rettigheter og klageadgang
              </h2>
              <p>
                Etter personvernforordningen (GDPR) har du rett til å be om innsyn i
                opplysningene vi har lagret om deg, kreve retting eller sletting, be om
                begrensning av behandlingen, motsette deg behandling og be om
                dataportabilitet. Send henvendelse til{' '}
                <a
                  href="mailto:hei@dugnadpluss.no"
                  className="font-semibold text-[#1D4ED8] underline"
                >
                  hei@dugnadpluss.no
                </a>
                .
              </p>
              <p>
                Dersom du mener at vår behandling av personopplysninger bryter med
                personvernregelverket, har du rett til å klage til{' '}
                <strong>Datatilsynet</strong> (datatilsynet.no).
              </p>
            </section>
          </div>

          <div className="mt-10 border-t border-[#E2E8F0] pt-6">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              ← Tilbake til forsiden
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
