import Link from 'next/link';
import { Mail, PackageCheck, ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[#E2E8F0] bg-white text-[#334155]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[#0F172A]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1D4ED8] text-white">
                <PackageCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold tracking-tight text-[#0F172A]">
                DugnadPluss
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#475569]">
              Norsk dugnadsplattform med større pakninger, lavere utsalgspris og egne
              salgssider for hvert enkelt barn. Ingen forskuddsbetaling og 14 dagers
              betalingsfrist etter levering.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#1D4ED8]">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>0 kr i forskudd for laget</span>
            </div>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-plus-jakarta)] text-sm font-bold tracking-wide text-[#0F172A] uppercase">
              Snarveier
            </h2>
            <ul className="mt-4 space-y-1.5 text-sm">
              <li>
                <Link
                  href="/produkter"
                  className="inline-flex min-h-[44px] items-center text-[#334155] transition-colors hover:text-[#1D4ED8] hover:underline"
                >
                  Produkter og priser
                </Link>
              </li>
              <li>
                <Link
                  href="/kalkulator"
                  className="inline-flex min-h-[44px] items-center text-[#334155] transition-colors hover:text-[#1D4ED8] hover:underline"
                >
                  Fortjenestekalkulator
                </Link>
              </li>
              <li>
                <Link
                  href="/slik-fungerer-det"
                  className="inline-flex min-h-[44px] items-center text-[#334155] transition-colors hover:text-[#1D4ED8] hover:underline"
                >
                  Slik fungerer det
                </Link>
              </li>
              <li>
                <Link
                  href="/kom-i-gang"
                  className="inline-flex min-h-[44px] items-center font-semibold text-[#C2410C] transition-colors hover:text-[#9A3412] hover:underline"
                >
                  Start dugnad nå
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-plus-jakarta)] text-sm font-bold tracking-wide text-[#0F172A] uppercase">
              Portaler og eksempler
            </h2>
            <ul className="mt-4 space-y-1.5 text-sm">
              <li>
                <Link
                  href="/min-side"
                  className="inline-flex min-h-[44px] items-center text-[#334155] transition-colors hover:text-[#1D4ED8] hover:underline"
                >
                  Min side (innlogging)
                </Link>
              </li>
              <li>
                <Link
                  href="/lag/nordstrand-g2013"
                  className="inline-flex min-h-[44px] items-center text-[#334155] transition-colors hover:text-[#1D4ED8] hover:underline"
                >
                  Eksempel-lag: Nordstrand G2013
                </Link>
              </li>
              <li>
                <Link
                  href="/selger/oliver-nordstrand-g2013"
                  className="inline-flex min-h-[44px] items-center text-[#334155] transition-colors hover:text-[#1D4ED8] hover:underline"
                >
                  Eksempel barneside: Oliver
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-plus-jakarta)] text-sm font-bold tracking-wide text-[#0F172A] uppercase">
              Kontakt og personvern
            </h2>
            <ul className="mt-4 space-y-1.5 text-sm">
              <li>
                <a
                  href="mailto:hei@dugnadpluss.no"
                  className="inline-flex min-h-[44px] items-center gap-2 font-medium text-[#0F172A] transition-colors hover:text-[#1D4ED8] hover:underline"
                >
                  <Mail className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>hei@dugnadpluss.no</span>
                </a>
              </li>
              <li>
                <Link
                  href="/personvern"
                  className="inline-flex min-h-[44px] items-center text-[#334155] transition-colors hover:text-[#1D4ED8] hover:underline"
                >
                  Personvernerklæring (GDPR)
                </Link>
              </li>
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-[#475569]">
              Har du spørsmål om oppstart, levering eller ungenes salgssider? Send oss en
              e-post eller bruk oppstartsskjemaet under Start dugnad nå.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-[#475569] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} DugnadPluss. Laget for norske idrettslag, klasser og korps.</p>
          <p>Kun teknisk nødvendig sesjonskapsel ved innlogging — ingen reklamesporing.</p>
        </div>
      </div>
    </footer>
  );
}
