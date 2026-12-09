import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  Award,
  HeartHandshake,
  Package,
  Target,
} from 'lucide-react';
import { SellerOrderForm } from '@/components/SellerOrderForm';
import { ShareLinkButton } from '@/components/ShareLinkButton';
import { formatNok, PRODUCTS } from '@/lib/products';
import { getSellerBySlug } from '@/lib/store';

export const dynamic = 'force-dynamic';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = getSellerBySlug(slug);

  if (!data) {
    return {
      title: 'Salgsside ikke funnet',
    };
  }

  return {
    title: `Støtt ${data.seller.childName} – ${data.team.name}`,
    description: `Bestill nyttige hverdagsvarer fra ${data.seller.childName} og støtt ${data.team.name}. Større pakninger til lavere pris – betales ved levering.`,
  };
}

export default async function SellerPage({ params }: PageProps) {
  const { slug } = await params;
  const data = getSellerBySlug(slug);

  if (!data) {
    notFound();
  }

  const { seller, team, stats, teamDashboard } = data;
  const clampedTeamPercent = Math.min(
    100,
    Math.max(0, teamDashboard.progressPercent)
  );

  return (
    <main
      id="hovedinnhold"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      {/* Brødsmule tilbake til laget */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/lag/${team.slug}`}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-semibold text-[#111827] transition-colors hover:bg-[#F1F5F3]"
        >
          <ArrowLeft className="h-4 w-4 text-[#0F4C3A]" aria-hidden="true" />
          <span>Tilbake til {team.name}</span>
        </Link>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F5F3] px-3.5 py-1.5 text-xs font-semibold text-[#0F4C3A]">
          {team.clubName} · Personlig dugnadsside
        </span>
      </div>

      {/* Toppseksjon: Barnets hilsen, deleknapp og to statuskort */}
      <section className="mb-10 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FEF3C7] px-3.5 py-1 text-xs font-semibold text-[#92400E]">
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              <span>Direkte støtte til {team.name}</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              Støtt {seller.childName}
            </h1>

            <blockquote className="rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] p-4 text-base leading-relaxed text-[#374151]">
              «{seller.personalMessage}»
              <footer className="mt-2 text-xs font-medium text-[#4B5563]">
                — {seller.childName} (kontaktperson: {seller.name})
              </footer>
            </blockquote>
          </div>

          <div className="shrink-0 space-y-2 lg:text-right">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#4B5563]">
              Del salgssiden med familie og naboer
            </p>
            <ShareLinkButton
              path={`/selger/${seller.sellerSlug}`}
              shareText={`Hei! Støtt ${seller.childName} og ${team.name} ved å bestille nyttige hverdagsvarer her:`}
              className="lg:justify-end"
            />
          </div>
        </div>

        {/* To tydelige statuskort */}
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Kort 1: Barnets bidrag hittil */}
          <div className="rounded-2xl border border-[#D1DDD8] bg-[#F1F5F3] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[#0F4C3A]">
                {seller.childName} sitt bidrag hittil
              </p>
              <Award className="h-5 w-5 text-[#0F4C3A]" aria-hidden="true" />
            </div>
            <p className="mt-2 text-3xl font-bold text-[#0F4C3A]">
              {formatNok(stats.totalProfit)}
            </p>
            <p className="mt-1 text-sm text-[#374151]">
              opptjent rett til lagkassa gjennom{' '}
              <strong className="font-semibold text-[#111827]">
                {stats.totalPacks} solgte pakker
              </strong>{' '}
              ({stats.orderCount} bestillinger)
            </p>
          </div>

          {/* Kort 2: Lagets felles fremgang */}
          <div className="rounded-2xl border border-[#E5E7EB] bg-[#FAF9F6] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[#111827]">
                Lagets felles fremgang ({team.name})
              </p>
              <Target className="h-5 w-5 text-[#D97706]" aria-hidden="true" />
            </div>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-2xl font-bold text-[#111827] sm:text-3xl">
                {formatNok(teamDashboard.totalProfit)}
              </p>
              <p className="text-sm font-medium text-[#4B5563]">
                av mål {formatNok(team.goalAmount)} (
                <strong className="text-[#0F4C3A]">
                  {teamDashboard.progressPercent} %
                </strong>
                )
              </p>
            </div>
            <div
              className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[#E5E7EB]"
              role="progressbar"
              aria-valuenow={teamDashboard.progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Lagets fremgang mot sparemålet: ${teamDashboard.progressPercent} prosent`}
            >
              <div
                className="h-full rounded-full bg-[#0F4C3A] transition-all duration-500"
                style={{ width: `${clampedTeamPercent}%` }}
              />
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-[#4B5563]">
              <Package className="h-3.5 w-3.5 text-[#0F4C3A]" aria-hidden="true" />
              <span>
                Hele laget har solgt {teamDashboard.totalPacks} pakker til
                sammen.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Bestillingsskjema med alle 8 produkter */}
      <SellerOrderForm
        sellerSlug={seller.sellerSlug}
        childName={seller.childName}
        teamName={team.name}
        products={PRODUCTS}
      />
    </main>
  );
}
