'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, PackageCheck, UserCheck, X } from 'lucide-react';

interface NavItem {
  href: string;
  label: string;
  matchPrefix?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { href: '/produkter', label: 'Produkter' },
  { href: '/kalkulator', label: 'Kalkulator' },
  { href: '/slik-fungerer-det', label: 'Slik fungerer det' },
  { href: '/lag/nordstrand-g2013', label: 'Eksempel-lag', matchPrefix: true },
  { href: '/min-side', label: 'Min side', matchPrefix: true },
];

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (item: NavItem) => {
    if (item.matchPrefix) {
      return pathname === item.href || pathname.startsWith(`${item.href}/`);
    }
    return pathname === item.href;
  };

  return (
    <header className="relative z-40 border-b border-[#E2E8F0] bg-[#F8FAFC]/95 backdrop-blur-md md:sticky md:top-0">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl px-1 text-[#0F172A] transition-colors hover:text-[#1D4ED8]"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1D4ED8] text-white shadow-sm">
            <PackageCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold tracking-tight text-[#0F172A]">
              DugnadPluss
            </span>
            <span className="text-[11px] font-medium text-[#475569]">
              Mer i pakka, mer i lagkassa
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Hovedmeny">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                    : 'text-[#334155] hover:bg-[#EFF6FF]/70 hover:text-[#1D4ED8]'
                }`}
              >
                {item.href === '/min-side' && (
                  <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/kom-i-gang"
            className="hidden min-h-[44px] items-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#C2410C] sm:inline-flex"
          >
            <span>Start dugnad</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobilmeny"
            aria-label={menuOpen ? 'Lukk hovedmeny' : 'Åpne hovedmeny'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A] transition-colors hover:bg-[#EFF6FF] lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobilmeny"
          aria-label="Mobilmeny"
          className="border-t border-[#E2E8F0] bg-white px-4 py-4 shadow-md lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-semibold transition-colors ${
                    active
                      ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                      : 'text-[#0F172A] hover:bg-[#EFF6FF]/70'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {item.href === '/min-side' && (
                      <UserCheck className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                    )}
                    <span>{item.label}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#475569]" aria-hidden="true" />
                </Link>
              );
            })}

            <div className="pt-2">
              <Link
                href="/kom-i-gang"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-5 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#C2410C]"
              >
                <span>Start dugnad nå</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
