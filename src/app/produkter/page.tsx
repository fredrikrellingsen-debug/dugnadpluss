import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { PRODUCTS, formatNok } from '@/lib/products';
import type { ProductCategory } from '@/types';

export const metadata: Metadata = {
  title: 'Produkter og priser',
  description:
    'Se alle 8 dugnadsprodukter fra DugnadPluss. Større pakninger og lavere utsalgspriser enn bransjestandard med høy fortjeneste til laget.',
};

const CATEGORY_SECTIONS: {
  id: string;
  category: ProductCategory;
  intro: string;
}[] = [
  {
    id: 'papir',
    category: 'Papir',
    intro:
      'Storselgende toalettpapir, kjøkkenrull og senterrull i ekstra store dugnadssekker. Gir familien flere ruller og lavere pris per rull.',
  },
  {
    id: 'sokker',
    category: 'Sokker',
    intro:
      'Myke og pustende bambussokker til hverdagsbruk. Lav utsalgspris gjør det lett for naboer, slekt og kolleger å legge til en pakke eller to.',
  },
  {
    id: 'hjem-og-sikkerhet',
    category: 'Hjem & Sikkerhet',
    intro:
      'Nyttige sesong- og trygghetsprodukter til hus, hytte, bil og båt med svært høy margin rett i lagkassa.',
  },
];

export default function ProdukterPage() {
  return (
    <main id="hovedinnhold">
      {/* Sidehode */}
      <section className="border-b border-[#E5E7EB] bg-[#FAF9F6] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold tracking-wide text-[#0F4C3A] uppercase">
              Sortiment · 8 gjennomtenkte hverdagsprodukter
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Produkter som faktisk gir mer for pengene
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#374151] sm:text-lg">
              Alle varene i sortimentet er satt sammen for å være enkle å selge: kjente
              forbruksvarer med større pakninger eller lavere pris, kombinert med høy
              fortjeneste til laget.
            </p>
          </div>

          <nav
            aria-label="Produktkategorier"
            className="mt-7 flex flex-wrap items-center gap-2.5"
          >
            {CATEGORY_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="inline-flex min-h-[44px] items-center rounded-xl border border-[#D1DDD8] bg-white px-4 py-2 text-sm font-semibold text-[#0F4C3A] shadow-xs transition-colors hover:bg-[#F1F5F3]"
              >
                {sec.category}
              </a>
            ))}
            <a
              href="#prissammenligning"
              className="inline-flex min-h-[44px] items-center rounded-xl border border-[#E5E7EB] bg-[#F1F5F3] px-4 py-2 text-sm font-semibold text-[#111827] transition-colors hover:bg-[#D1DDD8]/50"
            >
              Pristabell
            </a>
          </nav>
        </div>
      </section>

      {/* Kategoriseksjoner */}
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {CATEGORY_SECTIONS.map((sec, sectionIdx) => {
          const items = PRODUCTS.filter((p) => p.category === sec.category);
          return (
            <section key={sec.id} id={sec.id} className="scroll-mt-24">
              <div className="mb-6 max-w-2xl">
                <h2 className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#111827]">
                  {sec.category}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                  {sec.intro}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((product, idx) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    priority={sectionIdx === 0 && idx === 0}
                  />
                ))}
              </div>
            </section>
          );
        })}

        {/* Komplett prissammenligningstabell */}
        <section
          id="prissammenligning"
          className="scroll-mt-24 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#111827]">
                Priser og fortjeneste per pakke
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">
                Full oversikt over utsalgspris til kunde, innkjøpspris og hva laget
                beholder selv.
              </p>
            </div>
            <Link
              href="/kalkulator"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F4C3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A382A]"
            >
              <span>Beregn total inntjening</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobilvennlig kortvisning for pristabell (0 horisontal avkapping på 390px) */}
          <div className="mt-6 space-y-3 md:hidden">
            {PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="rounded-2xl border border-[#E5E7EB] bg-[#FAF9F6] p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-[#111827]">{product.name}</h3>
                    <p className="text-xs text-[#4B5563]">{product.packSize}</p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-[#F1F5F3] px-2.5 py-1 text-xs font-bold text-[#0F4C3A]">
                    +{formatNok(product.profitPerUnit)}
                  </span>
                </div>
                <p className="mt-2 text-xs font-semibold text-[#92400E]">
                  {product.valueHighlight}
                </p>
                <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-[#E5E7EB] pt-3 text-xs">
                  <div>
                    <dt className="text-[#4B5563]">Utsalgspris</dt>
                    <dd className="mt-0.5 font-bold text-[#111827]">
                      {formatNok(product.retailPrice)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#4B5563]">Innkjøp</dt>
                    <dd className="mt-0.5 font-semibold text-[#374151]">
                      {formatNok(product.costPrice)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#4B5563]">Fortjeneste</dt>
                    <dd className="mt-0.5 font-bold text-[#0F4C3A]">
                      +{formatNok(product.profitPerUnit)}
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          <div className="mt-6 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#FAF9F6] text-xs font-bold tracking-wide text-[#374151] uppercase">
                  <th className="px-4 py-3">Produkt</th>
                  <th className="px-4 py-3">Pakkestørrelse</th>
                  <th className="px-4 py-3 text-right">Utsalgspris</th>
                  <th className="px-4 py-3 text-right">Innkjøpspris</th>
                  <th className="px-4 py-3 text-right">Fortjeneste til laget</th>
                  <th className="px-4 py-3">Kundeverdi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {PRODUCTS.map((product) => (
                  <tr key={product.id} className="hover:bg-[#FAF9F6]">
                    <td className="px-4 py-3.5 font-semibold text-[#111827]">
                      {product.name}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-[#374151]">
                      {product.packSize}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right font-medium text-[#111827]">
                      {formatNok(product.retailPrice)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right text-[#4B5563]">
                      {formatNok(product.costPrice)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-right font-bold text-[#0F4C3A]">
                      +{formatNok(product.profitPerUnit)}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-[#92400E]">
                      {product.valueHighlight}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#D1DDD8] bg-[#F1F5F3] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5 text-sm font-medium text-[#111827]">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0F4C3A]" aria-hidden="true" />
              <span>
                Alle produkter kan kombineres fritt på ungenes salgssider og i lagets
                bestilling.
              </span>
            </div>
            <Link
              href="/kom-i-gang"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0F4C3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A382A]"
            >
              <span>Start dugnad nå</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
