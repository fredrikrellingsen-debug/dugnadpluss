'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  CheckCircle2,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import { formatNok } from '@/lib/products';
import type { OrderRecord, Product, ProductCategory } from '@/types';

interface SellerOrderFormProps {
  sellerSlug: string;
  childName: string;
  teamName: string;
  products: Product[];
}

const CATEGORIES: Array<'Alle' | ProductCategory> = [
  'Alle',
  'Papir',
  'Sokker',
  'Hjem & Sikkerhet',
];

export function SellerOrderForm({
  sellerSlug,
  childName,
  teamName,
  products,
}: SellerOrderFormProps) {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<
    'Alle' | ProductCategory
  >('Alle');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [deliveryNote, setDeliveryNote] = useState('');
  const [website, setWebsite] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  const visibleProducts = useMemo(() => {
    if (selectedCategory === 'Alle') {
      return products;
    }
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  const summary = useMemo(() => {
    const selectedItems: Array<{ product: Product; quantity: number }> = [];
    let totalPacks = 0;
    let totalRetail = 0;
    let totalProfit = 0;

    for (const product of products) {
      const qty = quantities[product.id] ?? 0;
      if (qty > 0) {
        selectedItems.push({ product, quantity: qty });
        totalPacks += qty;
        totalRetail += product.retailPrice * qty;
        totalProfit += product.profitPerUnit * qty;
      }
    }

    return { selectedItems, totalPacks, totalRetail, totalProfit };
  }, [products, quantities]);

  function updateQuantity(productId: string, delta: number) {
    setErrorMsg(null);
    setQuantities((prev) => {
      const current = prev[productId] ?? 0;
      const next = Math.max(0, Math.min(200, current + delta));
      return { ...prev, [productId]: next };
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg(null);

    if (summary.selectedItems.length === 0) {
      setErrorMsg('Velg minst én pakke fra produktlisten før du sender inn.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'WEB_LINK',
          sellerSlug,
          buyerName,
          buyerEmail,
          buyerPhone,
          deliveryNote,
          website,
          items: summary.selectedItems.map((entry) => ({
            productId: entry.product.id,
            quantity: entry.quantity,
          })),
        }),
      });

      const data = (await response.json()) as {
        order?: OrderRecord;
        error?: string;
      };

      if (!response.ok || !data.order) {
        setErrorMsg(
          data.error ?? 'Kunne ikke sende bestillingen. Kontroller feltene og prøv igjen.'
        );
        return;
      }

      setCompletedOrder(data.order);
      setQuantities({});
      setBuyerName('');
      setBuyerEmail('');
      setBuyerPhone('');
      setDeliveryNote('');
      router.refresh();
    } catch {
      setErrorMsg('Nettverksfeil ved innsending. Prøv igjen om et øyeblikk.');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (completedOrder) {
    return (
      <section
        aria-live="polite"
        className="rounded-2xl border border-[#0F4C3A]/25 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F4C3A] text-white">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <div className="flex-1 space-y-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-[#0F4C3A]">
                Bestilling bekreftet
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#111827]">
                Tusen takk for støtten, {completedOrder.buyerName}!
              </h2>
              <p className="mt-2 text-base text-[#374151]">
                Med denne bestillingen støttet du{' '}
                <strong className="font-semibold text-[#111827]">
                  {childName}
                </strong>{' '}
                og{' '}
                <strong className="font-semibold text-[#111827]">
                  {teamName}
                </strong>{' '}
                med hele{' '}
                <strong className="font-bold text-[#0F4C3A]">
                  {formatNok(completedOrder.totalProfit)}
                </strong>{' '}
                rett i lagkassa.
              </p>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] p-4">
              <h3 className="text-sm font-semibold text-[#111827]">
                Oppsummering av bestillingen
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-sm text-[#374151]">
                {completedOrder.items.map((item) => (
                  <li
                    key={item.productId}
                    className="flex items-center justify-between gap-4"
                  >
                    <span>
                      {item.quantity} × {item.productName ?? item.productId}
                    </span>
                    <span className="font-medium text-[#111827]">
                      {formatNok(item.retailPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E7EB] pt-3 text-sm">
                <span className="font-semibold text-[#111827]">
                  Totalt å betale ved levering
                </span>
                <span className="text-lg font-bold text-[#111827]">
                  {formatNok(completedOrder.totalRetail)}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#4B5563]">
              Fremdriften for både {childName} og hele laget er oppdatert øverst
              på siden. Du betaler først når varene blir levert.
            </p>

            <div>
              <button
                type="button"
                onClick={() => setCompletedOrder(null)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0F4C3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A382A] cursor-pointer"
              >
                Legg inn en ny bestilling
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Venstre kolonne: Produktvelger */}
      <section aria-labelledby="velg-produkter-heading" className="lg:col-span-7 xl:col-span-8">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="velg-produkter-heading"
              className="text-xl font-bold text-[#111827] sm:text-2xl"
            >
              Velg produkter fra {childName}
            </h2>
            <p className="mt-1 text-sm text-[#4B5563]">
              Større pakninger og lavere pris enn vanlig dugnad – betales ved levering.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filtrer produkter etter kategori"
          className="mb-6 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0F4C3A] text-white'
                    : 'border border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F1F5F3]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {visibleProducts.map((product) => {
            const qty = quantities[product.id] ?? 0;
            return (
              <article
                key={product.id}
                className={`flex flex-col overflow-hidden rounded-2xl border bg-white transition-shadow ${
                  qty > 0
                    ? 'border-[#0F4C3A] ring-1 ring-[#0F4C3A]/20 shadow-sm'
                    : 'border-[#E5E7EB]'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1F5F3]">
                  <img
                    src={product.image}
                    alt={`${product.name} – ${product.packSize}`}
                    width={900}
                    height={675}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-semibold text-[#92400E] shadow-xs">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Mer for pengene
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#4B5563]">
                        {product.category} · {product.packSize}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-[#111827]">
                        {product.name}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-2 text-xs font-medium text-[#92400E]">
                    {product.valueHighlight}
                  </p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#374151]">
                    {product.description}
                  </p>

                  <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] p-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-medium text-[#4B5563]">
                        Pris til deg
                      </span>
                      <span className="text-lg font-bold text-[#111827]">
                        {formatNok(product.retailPrice)}
                      </span>
                    </div>
                    <div className="mt-1 flex items-baseline justify-between gap-2 text-xs">
                      <span className="text-[#4B5563]">Fortjeneste til laget</span>
                      <span className="font-semibold text-[#0F4C3A]">
                        +{formatNok(product.profitPerUnit)} per pakke
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[#374151]">
                      Antall pakker
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, -1)}
                        disabled={qty === 0}
                        aria-label={`Fjern én pakke ${product.name}`}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#111827] transition-colors hover:bg-[#F1F5F3] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span
                        className="min-w-[2.25rem] text-center text-base font-bold text-[#111827]"
                        aria-live="polite"
                      >
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, 1)}
                        aria-label={`Legg til én pakke ${product.name}`}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F4C3A] text-white transition-colors hover:bg-[#0A382A] cursor-pointer"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Høyre kolonne: Bestillingsoppsummering og skjema */}
      <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-6">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="flex items-center gap-2.5 border-b border-[#E5E7EB] pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1F5F3] text-[#0F4C3A]">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#111827]">
                Din bestilling hos {childName}
              </h2>
              <p className="text-xs text-[#4B5563]">
                Støtter {teamName} direkte
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {summary.selectedItems.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#D1DDD8] bg-[#FAF9F6] p-4 text-center text-sm text-[#4B5563]">
                <Package className="mx-auto mb-1.5 h-5 w-5 text-[#0F4C3A]" aria-hidden="true" />
                Bruk <strong>+</strong>-knappene for å legge til ønskede pakker.
              </div>
            ) : (
              <ul className="divide-y divide-[#E5E7EB] rounded-xl border border-[#E5E7EB] bg-[#FAF9F6] px-3.5">
                {summary.selectedItems.map(({ product, quantity }) => (
                  <li
                    key={product.id}
                    className="flex items-center justify-between gap-2 py-2.5 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-[#111827]">
                        {quantity} × {product.name}
                      </p>
                      <p className="text-xs text-[#0F4C3A]">
                        +{formatNok(product.profitPerUnit * quantity)} til laget
                      </p>
                    </div>
                    <span className="font-semibold text-[#111827]">
                      {formatNok(product.retailPrice * quantity)}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="rounded-xl bg-[#F1F5F3] p-4 space-y-2">
              <div className="flex items-center justify-between gap-3 text-sm text-[#374151]">
                <span>Antall valgte pakker</span>
                <span className="shrink-0 whitespace-nowrap font-semibold text-[#111827]">
                  {summary.totalPacks} stk
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 text-sm text-[#374151]">
                <span>Totalt å betale ved levering</span>
                <span className="shrink-0 whitespace-nowrap text-lg font-bold text-[#111827]">
                  {formatNok(summary.totalRetail)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-[#D1DDD8] pt-2 text-sm">
                <span className="font-semibold text-[#0F4C3A]">
                  Fortjeneste til {teamName}
                </span>
                <span className="shrink-0 whitespace-nowrap text-base font-bold text-[#0F4C3A]">
                  +{formatNok(summary.totalProfit)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wide text-[#374151]">
              Dine kontaktopplysninger
            </h3>

            {/* Skjult honeypot mot automatisk spam */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="order-website">Nettsted (la stå tomt)</label>
              <input
                id="order-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="buyer-name"
                className="block text-sm font-semibold text-[#111827]"
              >
                Fullt navn
              </label>
              <input
                id="buyer-name"
                name="buyerName"
                type="text"
                required
                minLength={2}
                maxLength={100}
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="F.eks. Kari Nordmann"
                className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280]"
              />
            </div>

            <div>
              <label
                htmlFor="buyer-email"
                className="block text-sm font-semibold text-[#111827]"
              >
                E-postadresse
              </label>
              <input
                id="buyer-email"
                name="buyerEmail"
                type="email"
                required
                maxLength={150}
                value={buyerEmail}
                onChange={(e) => setBuyerEmail(e.target.value)}
                placeholder="kari@epost.no"
                className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280]"
              />
            </div>

            <div>
              <label
                htmlFor="buyer-phone"
                className="block text-sm font-semibold text-[#111827]"
              >
                Telefonnummer
              </label>
              <input
                id="buyer-phone"
                name="buyerPhone"
                type="tel"
                required
                minLength={6}
                maxLength={30}
                value={buyerPhone}
                onChange={(e) => setBuyerPhone(e.target.value)}
                placeholder="900 12 345"
                className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280]"
              />
            </div>

            <div>
              <label
                htmlFor="delivery-note"
                className="block text-sm font-semibold text-[#111827]"
              >
                Leveringsbeskjed{' '}
                <span className="font-normal text-[#4B5563]">(valgfri)</span>
              </label>
              <textarea
                id="delivery-note"
                name="deliveryNote"
                rows={2}
                maxLength={500}
                value={deliveryNote}
                onChange={(e) => setDeliveryNote(e.target.value)}
                placeholder="F.eks. adresse, størrelse på sokker eller når det passer best"
                className="mt-1.5 block w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#6B7280]"
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F4C3A] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#0A382A] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              {isSubmitting
                ? 'Sender bestilling...'
                : `Send bestilling (${formatNok(summary.totalRetail)})`}
            </button>

            <p className="flex items-start gap-2 text-xs leading-relaxed text-[#4B5563]">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" aria-hidden="true" />
              <span>
                Ingen forhåndsbetaling – du betaler enkelt når {childName} eller
                laget leverer varene.
              </span>
            </p>
          </div>
        </form>
      </aside>
    </div>
  );
}
