import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, Mail, ShieldCheck, Users } from 'lucide-react';
import { LeadForm } from '@/components/LeadForm';

export const metadata: Metadata = {
  title: 'Kom i gang med dugnad',
  description:
    'Registrer idrettslaget, skoleklassen eller korpset for en lønnsom dugnad med DugnadPluss. Ingen forskuddsbetaling og egne salgssider for hvert barn.',
};

const NEXT_STEPS = [
  {
    icon: Clock,
    title: '1. Vi setter opp lagprofilen',
    description:
      'Dere får opprettet egen lagside og innlogging til laglederportalen på Min side.',
  },
  {
    icon: Users,
    title: '2. Egne salgssider til alle barna',
    description:
      'Lagleder legger inn deltakerne (eller får hjelp av oss), og hvert barn får sin egen salgsadresse klar til deling.',
  },
  {
    icon: CheckCircle2,
    title: '3. Selg uten risiko og forskudd',
    description:
      'Følg fremgangen mot sparemålet i sanntid. Dere bestiller kun solgte pakker med 14 dagers betalingsfrist etter levering.',
  },
];

export default function KomIGangPage() {
  return (
    <main id="hovedinnhold">
      <section className="bg-[#F8FAFC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold tracking-wide text-[#1D4ED8] uppercase">
              Uforpliktende oppstart
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Kom i gang med DugnadPluss
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#334155] sm:text-lg">
              Fyll ut skjemaet under for å sette i gang dugnad for laget, klassen eller
              foreningen. Vi tar oss av oppsettet slik at foreldre og barn kan starte
              salget med én gang.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <LeadForm />
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 sm:p-7">
                <h2 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#0F172A]">
                  Hva skjer etter at dere sender inn?
                </h2>
                <div className="mt-5 space-y-5">
                  {NEXT_STEPS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex items-start gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-xs">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-bold text-[#0F172A]">{item.title}</h3>
                          <p className="mt-1 text-sm leading-relaxed text-[#334155]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
                <div className="flex items-center gap-2 text-sm font-bold text-[#1D4ED8]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  <span>Vil dere teste plattformen først?</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Se hvordan eksempel-laget Nordstrand G2013 bruker både barnas unike
                  salgssider og den innloggede portalen på Min side.
                </p>
                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                  <Link
                    href="/min-side"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                  >
                    <span>Test innlogget portal (Min side)</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/lag/nordstrand-g2013"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#EFF6FF]"
                  >
                    Se eksempel-lag: Nordstrand G2013
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 text-sm text-[#475569]">
                <p className="font-semibold text-[#0F172A]">Spørsmål før oppstart?</p>
                <a
                  href="mailto:hei@dugnadpluss.no"
                  className="mt-2 inline-flex min-h-[44px] items-center gap-2 font-semibold text-[#1D4ED8] hover:underline"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>hei@dugnadpluss.no</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
