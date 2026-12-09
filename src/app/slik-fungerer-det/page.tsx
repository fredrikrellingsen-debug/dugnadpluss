import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  PackageCheck,
  Share2,
  Truck,
  UserPlus,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Slik fungerer det',
  description:
    'Steg-for-steg guide til dugnad med DugnadPluss: unike salgssider for hvert barn, oversikt på Min side, levering og 14 dagers betalingsfrist.',
};

const STEPS = [
  {
    number: 'Steg 1',
    icon: UserPlus,
    title: 'Velg produkter og sett lagets sparemål',
    text: 'Laglederen sender inn en uforpliktende forespørsel under Kom i gang. Dere velger sparemål og legger inn barna som skal delta. Det koster 0 kr å komme i gang.',
  },
  {
    number: 'Steg 2',
    icon: Share2,
    title: 'Del unike salgssider for hvert enkelt barn',
    text: 'Hvert barn får sin personlige nettside (/selger/fornavn-lag) med egen hilsen og direkte bestillingsskjema. Lenken deles enkelt på SMS, melding eller sosiale medier med familie og naboer.',
  },
  {
    number: 'Steg 3',
    icon: BarChart3,
    title: 'Full oversikt på Min side — også for dørsalg',
    text: 'Foreldre og lagleder logger inn på Min side for å følge lagets samlede inntjening mot sparemålet og se hvor mye hvert barn har solgt. Dørsalg registreres manuelt på to sekunder.',
  },
  {
    number: 'Steg 4',
    icon: Truck,
    title: 'Levering og samlet oppgjør med 14 dagers betalingsfrist',
    text: 'Når salgsperioden er ferdig, bestilles kun det som faktisk er solgt. Varene leveres samlet til laget, og fakturaen har 14 dagers betalingsfrist etter levering.',
  },
];

const FAQS = [
  {
    question: 'Må laget betale noe på forhånd?',
    answer:
      'Nei. Det er 0 kr i forskuddsbetaling og ingen oppstartsgebyrer. Laget mottar faktura på innkjøpsprisen med 14 dagers betalingsfrist etter at varene er levert.',
  },
  {
    question: 'Hvordan fungerer barnas unike salgssider?',
    answer:
      'Når laglederen legger inn en deltaker på Min side, opprettes det automatisk en egen adresse (for eksempel /selger/oliver-nordstrand-g2013). Alle bestillinger som kommer inn via den siden blir automatisk knyttet til riktig barn og oppdaterer både barnets og lagets totaltall med én gang.',
  },
  {
    question: 'Kan vi kombinere digitalt salg med vanlig dørsalg?',
    answer:
      'Ja. Mange velger å dele lenken med familie som bor lenger unna, og samtidig ta imot bestillinger fra naboer ved døren. På Min side finnes et eget skjema for å registrere manuelle salg slik at hele dugnaden vises samlet på ett sted.',
  },
  {
    question: 'Hvordan logger foreldre og lagleder inn på Min side?',
    answer:
      'Laglederen og foreldre/deltakere logger inn med e-post og passord på /min-side. Der kan du også klikke på våre ferdige demoknapper for å prøve både lagleder-rollen og forelder/barn-rollen med én gang.',
  },
  {
    question: 'Hvorfor gir DugnadPluss mer for pengene enn tradisjonelle dugnader?',
    answer:
      'Vi bruker egne, merkevareuavhengige serier som NordMyk, FjordTørk, Varde, Glød og TryggHjem. Det gjør at vi kan legge flere ruller i toalett- og kjøkkenpapirsekkene, flere tennposer i boksen og lavere utsalgspris på hverdagsvarer — uten at laget mister fortjeneste.',
  },
];

export default function SlikFungererDetPage() {
  return (
    <main id="hovedinnhold">
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold tracking-wide text-[#1D4ED8] uppercase">
              Guide til dugnad
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Slik gjennomfører dere en lønnsom dugnad i 4 steg
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#334155] sm:text-lg">
              Fra første registrering til ferdig utleverte varer — uten forskudd, uten
              Excel-kaos og med egne salgssider for hvert enkelt barn.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.number}
                  className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1D4ED8] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="text-xs font-bold tracking-wide text-[#9A3412] uppercase">
                        {step.number}
                      </span>
                      <h2 className="font-[family-name:var(--font-plus-jakarta)] text-lg font-bold text-[#0F172A]">
                        {step.title}
                      </h2>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                    {step.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trygghetspunkter */}
      <section className="border-b border-[#E2E8F0] bg-[#EFF6FF] py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="flex items-start gap-3 rounded-2xl border border-[#BFDBFE] bg-white p-5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
            <div>
              <h3 className="font-bold text-[#0F172A]">0 kr i forskudd</h3>
              <p className="mt-1 text-sm text-[#475569]">
                Dere bestiller etter at salget er gjennomført og tar null økonomisk risiko.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-[#BFDBFE] bg-white p-5">
            <PackageCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
            <div>
              <h3 className="font-bold text-[#0F172A]">14 dagers betalingsfrist</h3>
              <p className="mt-1 text-sm text-[#475569]">
                God tid til å levere varene og samle inn betaling fra kjøperne før forfall.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-2xl border border-[#BFDBFE] bg-white p-5">
            <Share2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
            <div>
              <h3 className="font-bold text-[#0F172A]">Egne sider for barna</h3>
              <p className="mt-1 text-sm text-[#475569]">
                Alle ser hva laget har tjent hittil og sitt eget bidrag i lagportalen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
            Ofte stilte spørsmål
          </h2>
          <div className="mt-6 space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 open:bg-white open:shadow-xs"
              >
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-[family-name:var(--font-plus-jakarta)] text-base font-bold text-[#0F172A]">
                  <span>{faq.question}</span>
                  <span className="shrink-0 text-lg font-bold text-[#1D4ED8] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-br from-[#0F2942] via-[#133558] to-[#1E3A8A] p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold">
                Klar til å sette i gang for laget ditt?
              </h3>
              <p className="mt-1 text-sm text-[#DBEAFE]">
                Send en uforpliktende henvendelse eller test eksempel-laget først.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/kom-i-gang"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#C2410C]"
              >
                <span>Start dugnad</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/lag/nordstrand-g2013"
                className="inline-flex min-h-[44px] items-center rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
              >
                Se eksempel-lag
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
