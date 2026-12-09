import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ExternalLink,
  Share2,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users,
} from 'lucide-react';
import { CalculatorWidget } from '@/components/CalculatorWidget';
import { ProductCard } from '@/components/ProductCard';
import { PRODUCTS, formatNok } from '@/lib/products';
import { getTeamDashboard } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'DugnadPluss – Mer i hver pakke. Mer i lagkassa.',
  description:
    'Start en enkel og lønnsom dugnad for laget, skoleklassen eller korpset. Større pakninger til lavere pris, egne salgssider for hvert barn og full oversikt på Min side.',
};

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    icon: UserPlus,
    title: 'Opprett dugnad og få unik lenke til hvert barn',
    description:
      'Laglederen registrerer laget uten forskudd. Hvert barn får automatisk sin egen personlige salgsside som er klar til å deles på få minutter.',
  },
  {
    step: '02',
    icon: Share2,
    title: 'Barna deler egen salgsside med familie og naboer',
    description:
      'Besteforeldre, naboer og kolleger bestiller enkelt på nett via barnets lenke — eller bestiller ved døren mens foreldre registrerer salget rett inn.',
  },
  {
    step: '03',
    icon: BarChart3,
    title: 'Følg lagets inntjening live på Min side — 14 dagers faktura etter levering',
    description:
      'Både foreldre og lagleder ser oppdatert fortjeneste mot sparemålet i sanntid. Dere bestiller først når salget er gjort og betaler etter levering.',
  },
];

const VALUE_ADVANTAGES = [
  {
    badge: 'Papir i storsekk',
    title: '40–56 ruller toalettpapir i sekken',
    detail:
      'Der tradisjonelle sekker ofte stopper på 32 eller 48 ruller, gir NordMyk 40 eller hele 56 myke 3-lags ruller til lavere pris per rull.',
    profit: '+170 til +210 kr til laget per sekk',
  },
  {
    badge: 'Hverdagsfavoritt',
    title: '5 par bambussokker til 140 kr',
    detail:
      'Pustende og slitesterke hverdagssokker i myk bambusviskose som hele familien trenger. Lav utsalgspris gjør det lett for naboer å kjøpe flere pakker.',
    profit: '+75 kr til laget per 5-pakk',
  },
  {
    badge: 'Fyringssesong',
    title: '250 tennposer i storboksen',
    detail:
      'Luktfrie tennposer til peis, ovn og bålpanne med 50 ekstra poser i boksen og 30 kr lavere utsalgspris enn vanlig dugnadsstandard.',
    profit: '+125 kr til laget per boks',
  },
  {
    badge: 'Trygghet hjemme',
    title: 'XL brannteppe 1,5 × 1,5 m',
    detail:
      'Ekstra stor sikkerhetsduk på 1,5 × 1,5 meter for kjøkken og hytte til bare 220 kr. En fornuftig investering som gir høy støtte til lagkassa.',
    profit: '+125 kr til laget per teppe',
  },
];

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter(
    (p) =>
      p.featured ||
      p.id === 'prod-glod-tennposer' ||
      p.id === 'prod-trygghjem-brannteppe'
  ).slice(0, 6);

  const dashboard = getTeamDashboard('team-nordstrand-g2013');
  const clampedProgress = dashboard
    ? Math.min(100, Math.max(0, dashboard.progressPercent))
    : 0;

  return (
    <main id="hovedinnhold">
      {/* Hero */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1.5 text-xs font-bold text-[#1D4ED8]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#EA580C]" aria-hidden="true" />
              <span>Digital og fysisk dugnad for norske lag og klasser</span>
            </div>

            <h1 className="font-[family-name:var(--font-plus-jakarta)] text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Mer i hver pakke.{' '}
              <span className="text-[#1D4ED8]">Mer i lagkassa.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg">
              Med DugnadPluss får kjøperne større pakninger eller lavere pris enn hos
              tradisjonelle dugnadsaktører, mens laget beholder høy fortjeneste på hvert
              eneste salg. Hvert barn får sin egen unike salgsside — og hele laget følger
              fremgangen live.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/kom-i-gang"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#C2410C]"
              >
                <span>Start dugnad nå</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                href="/lag/nordstrand-g2013"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#BFDBFE] bg-white px-6 py-3 text-base font-semibold text-[#1D4ED8] shadow-xs transition-colors hover:bg-[#EFF6FF]"
              >
                <Users className="h-5 w-5" aria-hidden="true" />
                <span>Se ungenes salgssider</span>
              </Link>
            </div>

            <ul className="grid grid-cols-1 gap-2.5 pt-2 text-sm font-medium text-[#0F172A] sm:grid-cols-3">
              <li className="flex items-center gap-2">
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-[#1D4ED8]"
                  aria-hidden="true"
                />
                <span>14 dagers betalingsfrist</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-[#1D4ED8]"
                  aria-hidden="true"
                />
                <span>Egne unike salgssider for alle barna</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-[#1D4ED8]"
                  aria-hidden="true"
                />
                <span>0 kr i forskudd</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#BFDBFE] bg-[#EFF6FF] p-2 shadow-lg">
              <Image
                src="/images/hero-dugnad.webp"
                alt="Barn og foreldre i norsk idrettslag som pakker dugnadsvarer sammen"
                width={1344}
                height={756}
                priority
                fetchPriority="high"
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Slik fungerer det */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold tracking-wide text-[#1D4ED8] uppercase">
                Enkel dugnad fra start til mål
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Slik fungerer DugnadPluss i 3 steg
              </h2>
            </div>
            <Link
              href="/slik-fungerer-det"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              <span>Les komplett guide og vanlige spørsmål</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="flex flex-col rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1D4ED8] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#BFDBFE]">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-plus-jakarta)] text-lg font-bold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mer for pengene */}
      <section className="border-y border-[#E2E8F0] bg-[#EFF6FF] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-wide text-[#9A3412] uppercase">
              Større pakninger · Lavere priser
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              Derfor gir DugnadPluss mer for pengene
            </h2>
            <p className="mt-2 text-base text-[#334155]">
              Når naboer og familie føler at de gjør et godt kjøp, blir det enklere for
              ungene å selge — og dere når sparemålet raskere.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_ADVANTAGES.map((adv) => (
              <div
                key={adv.title}
                className="flex flex-col justify-between rounded-2xl border border-[#BFDBFE] bg-white p-5 shadow-xs"
              >
                <div>
                  <span className="inline-block rounded-full border border-[#FDBA74] bg-[#FFF7ED] px-3 py-1 text-xs font-bold text-[#9A3412]">
                    {adv.badge}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-lg font-bold text-[#0F172A]">
                    {adv.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {adv.detail}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#E2E8F0] pt-3 text-xs font-bold text-[#15803D]">
                  {adv.profit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Utvalgte produkter */}
      <section className="bg-[#F8FAFC] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-bold tracking-wide text-[#1D4ED8] uppercase">
                Nyttige hverdagsvarer alle trenger
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Utvalgte dugnadsprodukter
              </h2>
            </div>
            <Link
              href="/produkter"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#BFDBFE] bg-white px-4 py-2.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:bg-[#EFF6FF]"
            >
              <span>Se alle 8 produkter</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Interaktiv kalkulator */}
      <section className="border-y border-[#E2E8F0] bg-[#EFF6FF] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-sm font-bold tracking-wide text-[#1D4ED8] uppercase">
              Dugnadskalkulator
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              Hvor mye kan dere tjene på én runde?
            </h2>
          </div>

          <CalculatorWidget />
        </div>
      </section>

      {/* Live eksempel: Ungenes egne salgssider */}
      {dashboard && (
        <section className="bg-white py-14 sm:py-18">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#1D4ED8]">
                  <span>Live eksempel-lag</span>
                </div>
                <h2 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                  Se hvordan {dashboard.team.name} selger på nett
                </h2>
                <p className="mt-2 text-base text-[#334155]">
                  {dashboard.team.description} Klikk på et barn for å teste en ekte
                  salgsside, eller logg inn på Min side for å se hele lagportalen.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={`/lag/${dashboard.team.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#BFDBFE] bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:bg-[#EFF6FF]"
                >
                  <span>Åpne lagsiden</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/min-side"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                >
                  <span>Prøv Min side</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Fremdriftsbar for laget */}
            <div className="mt-8 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold tracking-wide text-[#1D4ED8] uppercase">
                    {dashboard.team.clubName} · Sparemål{' '}
                    {formatNok(dashboard.team.goalAmount)}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                    <span className="text-[#15803D]">{formatNok(dashboard.totalProfit)}</span>{' '}
                    opptjent hittil ({dashboard.progressPercent} %)
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="rounded-xl border border-[#BFDBFE] bg-white px-4 py-2.5">
                    <span className="block text-xs text-[#475569]">Solgte pakker</span>
                    <span className="font-bold text-[#0F172A]">
                      {dashboard.totalPacks} stk
                    </span>
                  </div>
                  <div className="rounded-xl border border-[#BFDBFE] bg-white px-4 py-2.5">
                    <span className="block text-xs text-[#475569]">Bestillinger</span>
                    <span className="font-bold text-[#0F172A]">
                      {dashboard.orderCount} stk
                    </span>
                  </div>
                </div>
              </div>

              <div
                className="mt-4 h-3.5 w-full overflow-hidden rounded-full bg-white"
                role="progressbar"
                aria-valuenow={clampedProgress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Fremgang mot sparemål: ${clampedProgress} prosent`}
              >
                <div
                  className="h-full rounded-full bg-[#16A34A] transition-all"
                  style={{ width: `${clampedProgress}%` }}
                />
              </div>
            </div>

            {/* Ungenes salgssider */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {dashboard.sellers.map((item) => (
                <Link
                  key={item.seller.id}
                  href={`/selger/${item.seller.sellerSlug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition-all hover:border-[#1D4ED8] hover:bg-white hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-[family-name:var(--font-plus-jakarta)] text-lg font-bold text-[#0F172A] group-hover:text-[#1D4ED8]">
                          {item.seller.childName}
                        </h3>
                        <p className="text-xs font-medium text-[#475569]">
                          /selger/{item.seller.sellerSlug}
                        </p>
                      </div>
                      <span className="rounded-full bg-[#EFF6FF] px-2.5 py-1 text-xs font-bold text-[#1D4ED8]">
                        {item.shareOfTeamProfitPercent} % av laget
                      </span>
                    </div>
                    <p className="mt-3 line-clamp-2 text-sm text-[#475569]">
                      «{item.seller.personalMessage}»
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-sm">
                    <div>
                      <span className="font-bold text-[#15803D]">
                        {formatNok(item.totalProfit)}
                      </span>{' '}
                      <span className="text-[#475569]">({item.totalPacks} pakker)</span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8]">
                      <span>Besøk side</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Avsluttende CTA */}
      <section className="bg-gradient-to-br from-[#0F2942] via-[#133558] to-[#1E3A8A] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Uforpliktende oppstart · 0 kr i forskudd</span>
              </div>
              <h2 className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-white sm:text-4xl">
                Klar til å fylle lagkassa med mindre mas?
              </h2>
              <p className="text-base leading-relaxed text-[#DBEAFE]">
                Start dugnaden i dag og få ferdige salgssider til alle barna. Dere
                betaler ingenting på forhånd og får 14 dagers betalingsfrist etter
                levering.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/kom-i-gang"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-base font-bold text-white shadow-sm transition-colors hover:bg-[#C2410C]"
              >
                <span>Start dugnad nå</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                href="/kalkulator"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/20"
              >
                Beregn fortjeneste
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
