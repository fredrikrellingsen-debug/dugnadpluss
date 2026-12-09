'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator, Package, TrendingUp, Users } from 'lucide-react';
import { PRODUCTS, formatNok } from '@/lib/products';

const MIXED_PACKAGE_ID = 'mixed-bestseller';

interface CalcOption {
  id: string;
  label: string;
  packSummary: string;
  retailPrice: number;
  costPrice: number;
  profitPerUnit: number;
}

const BLENDED_OPTION: CalcOption = {
  id: MIXED_PACKAGE_ID,
  label: 'Blandet bestselgerpakke (anbefalt miks)',
  packSummary: '40 % Toalettpapir 40-pk, 20 % Familieballe XL, 20 % Kjøkkenrull, 20 % Bambussokker',
  retailPrice: 362,
  costPrice: 201,
  profitPerUnit: 161,
};

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}

export function CalculatorWidget() {
  const [selectedId, setSelectedId] = useState<string>(MIXED_PACKAGE_ID);
  const [participants, setParticipants] = useState<number>(20);
  const [packsPerParticipant, setPacksPerParticipant] = useState<number>(10);

  const options = useMemo<CalcOption[]>(() => {
    const productOptions: CalcOption[] = PRODUCTS.map((p) => ({
      id: p.id,
      label: `${p.name} (${p.packSize} – +${formatNok(p.profitPerUnit)} fortjeneste)`,
      packSummary: `${p.packSize} · Utsalgspris ${formatNok(p.retailPrice)} · ${p.valueHighlight}`,
      retailPrice: p.retailPrice,
      costPrice: p.costPrice,
      profitPerUnit: p.profitPerUnit,
    }));
    return [BLENDED_OPTION, ...productOptions];
  }, []);

  const activeOption = useMemo(
    () => options.find((o) => o.id === selectedId) ?? BLENDED_OPTION,
    [options, selectedId]
  );

  const totalPacks = participants * packsPerParticipant;
  const totalSales = totalPacks * activeOption.retailPrice;
  const totalCost = totalPacks * activeOption.costPrice;
  const totalProfit = totalPacks * activeOption.profitPerUnit;
  const profitPerChild = participants > 0 ? Math.round(totalProfit / participants) : 0;

  return (
    <div className="rounded-3xl border border-[#BFDBFE] bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-7">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
              <Calculator className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-xl font-bold text-[#0F172A]">
                Regn ut hva laget sitter igjen med
              </h3>
              <p className="mt-1 text-sm text-[#475569]">
                Velg produktmiks, antall barn eller deltakere og hvor mange pakker hver
                deltaker selger i snitt.
              </p>
            </div>
          </div>

          <div>
            <label
              htmlFor="calc-product"
              className="block text-sm font-semibold text-[#0F172A]"
            >
              Velg produkt eller miks
            </label>
            <select
              id="calc-product"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="mt-2 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm font-medium text-[#0F172A] shadow-xs focus:border-[#1D4ED8] focus:outline-none"
            >
              {options.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
            <p className="mt-2 text-xs text-[#475569]">{activeOption.packSummary}</p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label
                htmlFor="calc-participants-number"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A]"
              >
                <Users className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                <span>Antall barn / deltakere</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="calc-participants-number"
                  type="number"
                  min={5}
                  max={100}
                  value={participants}
                  onChange={(e) =>
                    setParticipants(clampInt(Number(e.target.value), 5, 100))
                  }
                  className="min-h-[44px] w-20 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-center text-sm font-bold text-[#0F172A]"
                />
                <span className="text-xs font-medium text-[#475569]">stk</span>
              </div>
            </div>
            <input
              aria-label="Juster antall barn eller deltakere"
              type="range"
              min={5}
              max={100}
              value={participants}
              onChange={(e) => setParticipants(clampInt(Number(e.target.value), 5, 100))}
              className="mt-3 h-2 w-full cursor-pointer accent-[#1D4ED8]"
            />
            <div className="mt-1 flex justify-between text-xs text-[#475569]">
              <span>5 deltakere</span>
              <span>50 deltakere</span>
              <span>100 deltakere</span>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label
                htmlFor="calc-packs-number"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A]"
              >
                <Package className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                <span>Pakker per deltaker</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="calc-packs-number"
                  type="number"
                  min={2}
                  max={25}
                  value={packsPerParticipant}
                  onChange={(e) =>
                    setPacksPerParticipant(clampInt(Number(e.target.value), 2, 25))
                  }
                  className="min-h-[44px] w-20 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-center text-sm font-bold text-[#0F172A]"
                />
                <span className="text-xs font-medium text-[#475569]">pakker</span>
              </div>
            </div>
            <input
              aria-label="Juster pakker per deltaker"
              type="range"
              min={2}
              max={25}
              value={packsPerParticipant}
              onChange={(e) =>
                setPacksPerParticipant(clampInt(Number(e.target.value), 2, 25))
              }
              className="mt-3 h-2 w-full cursor-pointer accent-[#1D4ED8]"
            />
            <div className="mt-1 flex justify-between text-xs text-[#475569]">
              <span>2 pakker</span>
              <span>12 pakker</span>
              <span>25 pakker</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 sm:p-7 lg:col-span-5">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#1D4ED8] shadow-xs">
              <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Estimert resultat for laget</span>
            </div>

            <p className="mt-4 text-sm font-semibold text-[#334155]">
              Lagets netto fortjeneste
            </p>
            <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-4xl font-extrabold tracking-tight text-[#15803D] sm:text-5xl">
              {formatNok(totalProfit)}
            </p>
            <p className="mt-2 text-sm text-[#334155]">
              Tilsvarende{' '}
              <span className="font-bold text-[#0F172A]">
                {formatNok(profitPerChild)}
              </span>{' '}
              i fortjeneste per deltaker.
            </p>

            <dl className="mt-6 space-y-3 rounded-xl border border-[#BFDBFE] bg-white p-4 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#475569]">Antall pakker totalt</dt>
                <dd className="font-bold text-[#0F172A]">{totalPacks} pakker</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#475569]">Totalt salg (omsetning)</dt>
                <dd className="font-bold text-[#0F172A]">{formatNok(totalSales)}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-[#475569]">Innkjøpskostnad (betales etter salg)</dt>
                <dd className="font-semibold text-[#334155]">{formatNok(totalCost)}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 space-y-3">
            <Link
              href="/kom-i-gang"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#C2410C]"
            >
              <span>Start dugnad med dette målet</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="text-center text-xs text-[#475569]">
              0 kr i forskudd · 14 dagers betalingsfrist etter levering
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
