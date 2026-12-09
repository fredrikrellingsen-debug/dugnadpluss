import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CalculatorWidget } from '@/components/CalculatorWidget';
import { PRODUCTS, formatNok } from '@/lib/products';

export const metadata: Metadata = {
  title: 'Dugnadskalkulator – Beregn lagets fortjeneste',
  description:
    'Regn ut hvor mye idrettslaget, skoleklassen eller korpset tjener med DugnadPluss. Juster antall barn, pakker per deltaker og se netto fortjeneste umiddelbart.',
};

export default function KalkulatorPage() {
  const sampleParticipants = 20;
  const samplePacksEach = 10;
  const sampleTotalPacks = sampleParticipants * samplePacksEach;

  return (
    <main id="hovedinnhold">
      <section className="border-b border-[#E5E7EB] bg-[#FAF9F6] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold tracking-wide text-[#0F4C3A] uppercase">
              Kalkulator uten skjulte gebyrer
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Beregn hvor mye dere kan tjene på dugnaden
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#374151] sm:text-lg">
              Test ulike produkter, antall deltakere og salgsmål. Med 0 kr i forskudd
              bestiller dere kun det som faktisk er solgt.
            </p>
          </div>

          <div className="mt-8">
            <CalculatorWidget />
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#111827]">
                Eksempel på inntjening per produkt
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">
                Tallene under viser fortjeneste per pakke og total fortjeneste dersom{' '}
                {sampleParticipants} barn selger {samplePacksEach} pakker hver (
                {sampleTotalPacks} pakker totalt).
              </p>
            </div>
            <Link
              href="/produkter"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0F4C3A] hover:underline"
            >
              <span>Se detaljer for hvert produkt</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((product) => {
              const exampleProfit = product.profitPerUnit * sampleTotalPacks;
              return (
                <div
                  key={product.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-[#FAF9F6] p-5"
                >
                  <div>
                    <span className="text-xs font-bold text-[#92400E]">
                      {product.category}
                    </span>
                    <h3 className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-base font-bold text-[#111827]">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#4B5563]">{product.packSize}</p>
                  </div>

                  <div className="mt-4 space-y-1.5 border-t border-[#E5E7EB] pt-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#4B5563]">Fortjeneste / pk</span>
                      <span className="font-bold text-[#0F4C3A]">
                        +{formatNok(product.profitPerUnit)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#4B5563]">Ved 200 pk totalt</span>
                      <span className="font-extrabold text-[#111827]">
                        {formatNok(exampleProfit)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
