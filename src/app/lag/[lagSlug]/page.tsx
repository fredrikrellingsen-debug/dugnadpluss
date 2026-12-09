import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  LogIn,
  Package,
  ShoppingBag,
  Target,
  Users,
} from 'lucide-react';
import { ShareLinkButton } from '@/components/ShareLinkButton';
import { formatNok } from '@/lib/products';
import { getTeamBySlug, getTeamDashboard } from '@/lib/store';

export const dynamic = 'force-dynamic';

type PageProps = {
  params: Promise<{ lagSlug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lagSlug } = await params;
  const team = getTeamBySlug(lagSlug);

  if (!team) {
    return {
      title: 'Lag ikke funnet',
    };
  }

  return {
    title: `${team.name} – Dugnadsside`,
    description: `${team.description} Se lagets innsamlingsmål og støtt en av deltakerne i ${team.name}.`,
  };
}

export default async function TeamPage({ params }: PageProps) {
  const { lagSlug } = await params;
  const team = getTeamBySlug(lagSlug);

  if (!team) {
    notFound();
  }

  const dashboard = getTeamDashboard(team.id);
  if (!dashboard) {
    notFound();
  }

  const clampedPercent = Math.min(100, Math.max(0, dashboard.progressPercent));
  const remainingAmount = Math.max(0, team.goalAmount - dashboard.totalProfit);

  return (
    <main
      id="hovedinnhold"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      {/* Toppseksjon for laget */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] px-3.5 py-1.5 text-xs font-semibold text-[#1D4ED8]">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>{team.clubName} · Aktiv dugnad</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              {team.name}
            </h1>
            <p className="text-base leading-relaxed text-[#334155] sm:text-lg">
              {team.description}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
            <ShareLinkButton
              path={`/lag/${team.slug}`}
              label="Kopier laglenke"
              shareText={`Hei! Støtt ${team.name} i dugnaden vår her:`}
            />
            <Link
              href="/min-side"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#EFF6FF]"
            >
              <LogIn className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
              <span>Logg inn for lagmedlemmer</span>
            </Link>
          </div>
        </div>

        {/* Stor innsamlingsbar */}
        <div className="mt-8 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#1D4ED8]">
                Totalt tjent til lagkassa så langt
              </p>
              <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                <span className="text-3xl font-bold tracking-tight text-[#15803D] sm:text-4xl">
                  {formatNok(dashboard.totalProfit)}
                </span>
                <span className="text-sm font-medium text-[#334155]">
                  av sparemålet på {formatNok(team.goalAmount)}
                </span>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-xl bg-white px-4 py-2 text-sm font-bold text-[#1D4ED8] shadow-xs sm:self-auto">
              <Target className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
              <span>{dashboard.progressPercent} % av målet nådd</span>
            </div>
          </div>

          <div
            className="mt-4 h-4 w-full overflow-hidden rounded-full bg-white ring-1 ring-[#BFDBFE]"
            role="progressbar"
            aria-valuenow={dashboard.progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Innsamlingsfremdrift for ${team.name}: ${dashboard.progressPercent} prosent`}
          >
            <div
              className="h-full rounded-full bg-[#16A34A] transition-all duration-500"
              style={{ width: `${clampedPercent}%` }}
            />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3">
              <Package className="h-5 w-5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#475569]">
                  Pakker solgt
                </p>
                <p className="text-base font-bold text-[#0F172A]">
                  {dashboard.totalPacks} pakker
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3">
              <ShoppingBag className="h-5 w-5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#475569]">
                  Bestillinger
                </p>
                <p className="text-base font-bold text-[#0F172A]">
                  {dashboard.orderCount} bestillinger
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#EA580C]" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-[#475569]">
                  {remainingAmount === 0 ? 'Sparemål nådd' : 'Gjenstår til mål'}
                </p>
                <p className="text-base font-bold text-[#0F172A]">
                  {remainingAmount === 0
                    ? 'Målet er oppnådd!'
                    : formatNok(remainingAmount)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seksjon: Støtt en av deltakerne våre */}
      <section aria-labelledby="deltakere-heading" className="mt-10">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="deltakere-heading"
              className="text-2xl font-bold text-[#0F172A] sm:text-3xl"
            >
              Støtt en av deltakerne våre
            </h2>
            <p className="mt-1 text-base text-[#475569]">
              Velg hvem du vil handle fra. Alle bestillinger teller rett inn på{' '}
              {team.name} sitt felles sparemål.
            </p>
          </div>
          <p className="text-sm font-medium text-[#334155]">
            {dashboard.sellers.length} aktive deltakere
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dashboard.sellers.map((entry) => {
            const { seller } = entry;
            return (
              <article
                key={seller.id}
                className="flex flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-[#0F172A]">
                      {seller.childName}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#475569]">
                      Kontakt: {seller.name}
                    </p>
                  </div>
                  {seller.role === 'LEADER' ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#EFF6FF] px-2.5 py-1 text-xs font-semibold text-[#1D4ED8]">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      Lagleder
                    </span>
                  ) : (
                    <span className="inline-flex shrink-0 items-center rounded-full border border-[#FDBA74] bg-[#FFF7ED] px-2.5 py-1 text-xs font-semibold text-[#9A3412]">
                      Deltaker
                    </span>
                  )}
                </div>

                <p className="mt-3 flex-1 rounded-xl bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-[#334155]">
                  «{seller.personalMessage}»
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3">
                  <div>
                    <p className="text-xs text-[#475569]">Bidrag hittil</p>
                    <p className="text-base font-bold text-[#15803D]">
                      {formatNok(entry.totalProfit)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#475569]">Pakker solgt</p>
                    <p className="text-base font-bold text-[#0F172A]">
                      {entry.totalPacks} stk
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <Link
                    href={`/selger/${seller.sellerSlug}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                  >
                    <span>Gå til {seller.childName} sin salgsside</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Bunnboks for medlemmer */}
      <section className="mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <h2 className="text-lg font-bold text-[#0F172A]">
            Er du forelder, spiller eller lagleder i {team.name}?
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Logg inn på Min side for å se din egen salgsoversikt, registrere
            dørsalg og følge lagets fremgang mot sparemålet.
          </p>
        </div>
        <div className="mt-4 shrink-0 sm:mt-0">
          <Link
            href="/min-side"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#1D4ED8] bg-white px-5 py-2.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:bg-[#EFF6FF]"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            <span>Gå til Min side</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
