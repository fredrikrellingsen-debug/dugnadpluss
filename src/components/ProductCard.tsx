import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import { formatNok } from '@/lib/products';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative overflow-hidden bg-[#EFF6FF]">
        <Image
          src={product.image}
          alt={`${product.name} – ${product.packSize}`}
          width={900}
          height={675}
          priority={priority}
          loading="eager"
          decoding="sync"
          className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute top-3 left-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#0F172A] shadow-sm backdrop-blur-sm">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#FDBA74] bg-[#FFF7ED] px-3 py-1 text-xs font-bold text-[#9A3412]">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#EA580C]" aria-hidden="true" />
          <span>{product.valueHighlight}</span>
        </div>

        <h3 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-lg font-bold text-[#0F172A]">
          {product.name}
        </h3>
        <p className="mt-0.5 text-sm font-semibold text-[#1D4ED8]">
          Pakkestørrelse: {product.packSize}
        </p>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#475569]">
          {product.description}
        </p>

        <dl className="mt-5 space-y-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-sm">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#475569]">Utsalgspris</dt>
            <dd className="font-semibold text-[#0F172A]">
              {formatNok(product.retailPrice)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-[#475569]">Innkjøpspris</dt>
            <dd className="font-medium text-[#334155]">
              {formatNok(product.costPrice)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-[#BFDBFE] pt-2">
            <dt className="font-bold text-[#15803D]">Fortjeneste til laget</dt>
            <dd className="rounded-md border border-[#BBF7D0] bg-[#F0FDF4] px-2.5 py-0.5 font-bold text-[#15803D]">
              +{formatNok(product.profitPerUnit)} / pakke
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
