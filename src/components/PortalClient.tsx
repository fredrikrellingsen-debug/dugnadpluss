'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  KeyRound,
  LogIn,
  LogOut,
  Package,
  PlusCircle,
  ShoppingBag,
  Target,
  TrendingUp,
  UserPlus,
  Users,
} from 'lucide-react';
import { ShareLinkButton } from '@/components/ShareLinkButton';
import { formatNok } from '@/lib/products';
import type {
  OrderRecord,
  Product,
  SellerPublic,
  SellerStats,
  SessionUser,
  Team,
  TeamDashboardData,
} from '@/types';

interface PortalClientProps {
  initialUser: SessionUser | null;
  initialDashboard: TeamDashboardData | null;
  initialMyStats: SellerStats | null;
  initialMyOrders: OrderRecord[];
  initialTeamOrders: OrderRecord[];
  products: Product[];
}

interface MePayload {
  user: SessionUser;
  dashboard: TeamDashboardData | null;
  myStats: SellerStats | null;
  myOrders: OrderRecord[];
  teamOrders?: OrderRecord[];
}

function formatNorwegianDate(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return isoString;
  }
  return new Intl.DateTimeFormat('nb-NO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function PortalClient({
  initialUser,
  initialDashboard,
  initialMyStats,
  initialMyOrders,
  initialTeamOrders,
  products,
}: PortalClientProps) {
  const router = useRouter();

  const [user, setUser] = useState<SessionUser | null>(initialUser);
  const [dashboard, setDashboard] = useState<TeamDashboardData | null>(
    initialDashboard
  );
  const [myStats, setMyStats] = useState<SellerStats | null>(initialMyStats);
  const [myOrders, setMyOrders] = useState<OrderRecord[]>(initialMyOrders);
  const [teamOrders, setTeamOrders] =
    useState<OrderRecord[]>(initialTeamOrders);

  // Innlogging
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Manuelt salg
  const [manualProductId, setManualProductId] = useState<string>(
    products[0]?.id ?? ''
  );
  const [manualQuantity, setManualQuantity] = useState<number>(1);
  const [manualBuyerName, setManualBuyerName] = useState('');
  const [manualBuyerPhone, setManualBuyerPhone] = useState('');
  const [manualNote, setManualNote] = useState('');
  const [manualSellerId, setManualSellerId] = useState<string>(
    initialUser?.id ?? ''
  );
  const [manualLoading, setManualLoading] = useState(false);
  const [manualError, setManualError] = useState<string | null>(null);
  const [manualSuccess, setManualSuccess] = useState<string | null>(null);

  // Bestillingsvisning (for lagleder: egne vs hele laget)
  const [orderTab, setOrderTab] = useState<'mine' | 'team'>('mine');

  // Lagleder: nytt barn
  const [newGuardianName, setNewGuardianName] = useState('');
  const [newChildName, setNewChildName] = useState('');
  const [newSellerEmail, setNewSellerEmail] = useState('');
  const [newSellerPassword, setNewSellerPassword] = useState('dugnad2026');
  const [newPersonalMessage, setNewPersonalMessage] = useState('');
  const [createSellerLoading, setCreateSellerLoading] = useState(false);
  const [createSellerError, setCreateSellerError] = useState<string | null>(
    null
  );
  const [createdSellerResult, setCreatedSellerResult] = useState<{
    seller: SellerPublic;
    url: string;
  } | null>(null);

  // Lagleder: sparemål
  const [goalInput, setGoalInput] = useState<string>(
    initialDashboard ? String(initialDashboard.team.goalAmount) : '45000'
  );
  const [goalLoading, setGoalLoading] = useState(false);
  const [goalError, setGoalError] = useState<string | null>(null);
  const [goalSuccess, setGoalSuccess] = useState<string | null>(null);

  async function refreshPortalData() {
    const res = await fetch('/api/me', { cache: 'no-store' });
    if (!res.ok) {
      if (res.status === 401) {
        setUser(null);
        setDashboard(null);
        setMyStats(null);
        setMyOrders([]);
        setTeamOrders([]);
      }
      return;
    }

    const data = (await res.json()) as MePayload;
    setUser(data.user);
    setDashboard(data.dashboard);
    setMyStats(data.myStats);
    setMyOrders(data.myOrders);
    setTeamOrders(data.teamOrders ?? []);
    setManualSellerId((prev) => prev || data.user.id);
    if (data.dashboard) {
      setGoalInput(String(data.dashboard.team.goalAmount));
    }
    router.refresh();
  }

  async function performLogin(email: string, password: string) {
    setLoginError(null);
    setIsLoggingIn(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { user?: SessionUser; error?: string };
      if (!res.ok || !data.user) {
        setLoginError(data.error ?? 'Feil e-postadresse eller passord.');
        return;
      }

      setManualSellerId(data.user.id);
      await refreshPortalData();
    } catch {
      setLoginError('Nettverksfeil ved innlogging. Prøv igjen.');
    } finally {
      setIsLoggingIn(false);
    }
  }

  async function handleLoginSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await performLogin(loginEmail, loginPassword);
  }

  async function handleLogout() {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setUser(null);
      setDashboard(null);
      setMyStats(null);
      setMyOrders([]);
      setTeamOrders([]);
      setCreatedSellerResult(null);
      setManualSuccess(null);
      setGoalSuccess(null);
      router.refresh();
    }
  }

  async function handleManualOrderSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setManualError(null);
    setManualSuccess(null);

    if (!manualProductId) {
      setManualError('Velg et produkt først.');
      return;
    }

    setManualLoading(true);
    try {
      const payload: {
        source: 'MANUAL';
        sellerId?: string;
        buyerName: string;
        buyerEmail: string;
        buyerPhone: string;
        deliveryNote: string;
        items: Array<{ productId: string; quantity: number }>;
      } = {
        source: 'MANUAL',
        buyerName: manualBuyerName,
        buyerEmail: '',
        buyerPhone: manualBuyerPhone,
        deliveryNote: manualNote,
        items: [{ productId: manualProductId, quantity: manualQuantity }],
      };

      if (user?.role === 'LEADER' && manualSellerId) {
        payload.sellerId = manualSellerId;
      }

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as {
        order?: OrderRecord;
        error?: string;
      };

      if (!res.ok || !data.order) {
        setManualError(
          data.error ?? 'Kunne ikke registrere salget. Kontroller feltene.'
        );
        return;
      }

      setManualBuyerName('');
      setManualBuyerPhone('');
      setManualNote('');
      setManualQuantity(1);
      setManualSuccess(
        `Salg registrert for ${data.order.buyerName} (+${formatNok(data.order.totalProfit)} i fortjeneste til laget).`
      );
      await refreshPortalData();
    } catch {
      setManualError('Nettverksfeil ved registrering av salg.');
    } finally {
      setManualLoading(false);
    }
  }

  async function handleCreateSellerSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setCreateSellerError(null);
    setCreatedSellerResult(null);
    setCreateSellerLoading(true);

    try {
      const res = await fetch('/api/sellers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newGuardianName,
          childName: newChildName,
          email: newSellerEmail,
          password: newSellerPassword,
          personalMessage: newPersonalMessage,
        }),
      });

      const data = (await res.json()) as {
        seller?: SellerPublic;
        url?: string;
        error?: string;
      };

      if (!res.ok || !data.seller || !data.url) {
        setCreateSellerError(
          data.error ?? 'Kunne ikke opprette ny deltaker.'
        );
        return;
      }

      setCreatedSellerResult({ seller: data.seller, url: data.url });
      setNewGuardianName('');
      setNewChildName('');
      setNewSellerEmail('');
      setNewSellerPassword('dugnad2026');
      setNewPersonalMessage('');
      await refreshPortalData();
    } catch {
      setCreateSellerError('Nettverksfeil ved oppretting av deltaker.');
    } finally {
      setCreateSellerLoading(false);
    }
  }

  async function handleGoalUpdateSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setGoalError(null);
    setGoalSuccess(null);
    setGoalLoading(true);

    try {
      const res = await fetch('/api/team', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goalAmount: Number(goalInput) }),
      });

      const data = (await res.json()) as { team?: Team; error?: string };
      if (!res.ok || !data.team) {
        setGoalError(data.error ?? 'Kunne ikke oppdatere sparemålet.');
        return;
      }

      setGoalSuccess(
        `Sparemålet ble oppdatert til ${formatNok(data.team.goalAmount)}.`
      );
      await refreshPortalData();
    } catch {
      setGoalError('Nettverksfeil ved oppdatering av sparemål.');
    } finally {
      setGoalLoading(false);
    }
  }

  // Ikke innlogget visning
  if (!user || !dashboard) {
    return (
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold text-[#1D4ED8]">
            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            Lagportal for foreldre, deltakere og lagleder
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Logg inn på Min side
          </h1>
          <p className="mt-2 text-base text-[#475569]">
            Se hvor mye hele laget har tjent hittil, ditt eget bidrag og del din
            unike salgsside.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Innloggingsskjema */}
          <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-bold text-[#0F172A]">
              Logg inn med e-post og passord
            </h2>

            <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  E-postadresse
                </label>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="din@epost.no"
                  className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A]"
                />
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Passord
                </label>
                <input
                  id="login-password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A]"
                />
              </div>

              {loginError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                >
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoggingIn}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-60 cursor-pointer"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>{isLoggingIn ? 'Logger inn...' : 'Logg inn'}</span>
              </button>
            </form>
          </section>

          {/* Demo-tilgang boks */}
          <aside className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 sm:p-7 lg:col-span-5">
            <h2 className="text-lg font-bold text-[#1D4ED8]">
              Demo-tilgang (test portalen med ett klikk)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#334155]">
              Test den komplette portalen med eksempeldata for{' '}
              <strong>Nordstrand G2013 Fotball</strong>. Du kan registrere
              salg, opprette nye barn og endre sparemål uten å skrive passord.
            </p>

            <div className="mt-5 space-y-3">
              <button
                type="button"
                disabled={isLoggingIn}
                onClick={() =>
                  performLogin('henrik@nordstrand-demo.no', 'dugnad2026')
                }
                className="flex min-h-[52px] w-full flex-col items-start rounded-xl bg-[#1D4ED8] px-4 py-3 text-left text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-60 cursor-pointer"
              >
                <span className="text-sm font-bold">
                  Logg inn som Lagleder (Henrik Solberg)
                </span>
                <span className="mt-0.5 text-xs text-white/85">
                  Full oversikt, legg til nye barn og endre sparemål
                </span>
              </button>

              <button
                type="button"
                disabled={isLoggingIn}
                onClick={() =>
                  performLogin('maja@nordstrand-demo.no', 'dugnad2026')
                }
                className="flex min-h-[52px] w-full flex-col items-start rounded-xl border border-[#1D4ED8]/30 bg-white px-4 py-3 text-left text-[#0F172A] transition-colors hover:bg-[#F8FAFC] disabled:opacity-60 cursor-pointer"
              >
                <span className="text-sm font-bold text-[#1D4ED8]">
                  Logg inn som Forelder/Deltaker (Ingrid &amp; Maja)
                </span>
                <span className="mt-0.5 text-xs text-[#475569]">
                  Se lagets total, eget bidrag og registrer dørsalg
                </span>
              </button>
            </div>

            <div className="mt-5 border-t border-[#BFDBFE] pt-4 text-xs text-[#475569]">
              <p>
                Vil du heller se hvordan en offentlig lagside ser ut først?{' '}
                <Link
                  href="/lag/nordstrand-g2013"
                  className="font-semibold text-[#1D4ED8] underline underline-offset-2"
                >
                  Åpne Nordstrand G2013 Fotball
                </Link>
              </p>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // Innlogget visning
  const selectedManualProduct =
    products.find((p) => p.id === manualProductId) ?? products[0];
  const previewManualRetail = selectedManualProduct
    ? selectedManualProduct.retailPrice * manualQuantity
    : 0;
  const previewManualProfit = selectedManualProduct
    ? selectedManualProduct.profitPerUnit * manualQuantity
    : 0;

  const clampedTeamPercent = Math.min(
    100,
    Math.max(0, dashboard.progressPercent)
  );
  const sellerLookup = new Map(
    dashboard.sellers.map((s) => [s.seller.id, s.seller])
  );
  const displayedOrders =
    user.role === 'LEADER' && orderTab === 'team' ? teamOrders : myOrders;

  return (
    <div className="space-y-8">
      {/* Toppbar */}
      <header className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {user.role === 'LEADER' ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4ED8] px-3 py-1 text-xs font-semibold text-white">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  Lagleder
                </span>
              ) : (
                <span className="inline-flex items-center rounded-full border border-[#FDBA74] bg-[#FFF7ED] px-3 py-1 text-xs font-semibold text-[#9A3412]">
                  Deltaker / Forelder
                </span>
              )}
              <Link
                href={`/lag/${dashboard.team.slug}`}
                className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8] hover:underline"
              >
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                {dashboard.team.name}
              </Link>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Hei, {user.name}
            </h1>
            <p className="text-sm text-[#475569]">
              Salgsside knyttet til:{' '}
              <strong className="font-semibold text-[#0F172A]">
                {user.childName}
              </strong>{' '}
              (eksempeldata for testing)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href={`/selger/${user.sellerSlug}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
            >
              <span>Åpne min salgsside</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Link>

            <ShareLinkButton
              path={`/selger/${user.sellerSlug}`}
              shareText={`Hei! Støtt ${user.childName} og ${dashboard.team.name} ved å bestille nyttige hverdagsvarer her:`}
              label="Kopier min lenke"
              compact
            />

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#EFF6FF] cursor-pointer"
            >
              <LogOut className="h-4 w-4 text-[#475569]" aria-hidden="true" />
              <span>Logg ut</span>
            </button>
          </div>
        </div>
      </header>

      {/* 4 nøkkeltall-kort */}
      <section
        aria-label="Nøkkeltall for laget og ditt bidrag"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {/* Kort 1: Laget har tjent så langt */}
        <article className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#1D4ED8]">
              Laget har tjent så langt
            </p>
            <Target className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#15803D] sm:text-3xl">
            {formatNok(dashboard.totalProfit)}
          </p>
          <div
            className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white"
            role="progressbar"
            aria-valuenow={dashboard.progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Lagets fremgang mot sparemål"
          >
            <div
              className="h-full rounded-full bg-[#16A34A] transition-all duration-500"
              style={{ width: `${clampedTeamPercent}%` }}
            />
          </div>
          <p className="mt-2 text-xs font-medium text-[#334155]">
            {dashboard.progressPercent} % av mål ({formatNok(dashboard.team.goalAmount)})
          </p>
        </article>

        {/* Kort 2: Ditt bidrag til laget */}
        <article className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
              Ditt bidrag til laget
            </p>
            <TrendingUp className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl">
            {formatNok(myStats?.totalProfit ?? 0)}
          </p>
          <p className="mt-2 text-xs text-[#334155]">
            <strong className="font-semibold text-[#15803D]">
              {myStats?.shareOfTeamProfitPercent ?? 0} %
            </strong>{' '}
            av lagets totale inntjening ({user.childName})
          </p>
        </article>

        {/* Kort 3: Dine solgte pakker */}
        <article className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
              Dine solgte pakker
            </p>
            <Package className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl">
            {myStats?.totalPacks ?? 0} stk
          </p>
          <p className="mt-2 text-xs text-[#334155]">
            Fordelt på{' '}
            <strong className="font-semibold text-[#0F172A]">
              {myStats?.orderCount ?? 0} bestillinger
            </strong>{' '}
            ({formatNok(myStats?.totalRetail ?? 0)} omsatt)
          </p>
        </article>

        {/* Kort 4: Lagets totalt solgte pakker */}
        <article className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
              Lagets totalt solgte pakker
            </p>
            <ShoppingBag className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0F172A] sm:text-3xl">
            {dashboard.totalPacks} stk
          </p>
          <p className="mt-2 text-xs text-[#334155]">
            Samlet omsetning:{' '}
            <strong className="font-semibold text-[#0F172A]">
              {formatNok(dashboard.totalRetail)}
            </strong>
          </p>
        </article>
      </section>

      {/* Midtseksjon: Manuelt salg + Lagleder-panel */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Registrer manuelt salg */}
        <section
          aria-labelledby="manual-sale-heading"
          className={`rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs ${
            user.role === 'LEADER' ? 'lg:col-span-6' : 'lg:col-span-12'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
              <PlusCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="manual-sale-heading"
                className="text-lg font-bold text-[#0F172A]"
              >
                Registrer manuelt salg (dør-til-dør / forhåndssalg)
              </h2>
              <p className="text-xs text-[#475569]">
                Legg inn salg du har avtalt ansikt til ansikt, så teller de med
                i oversikten.
              </p>
            </div>
          </div>

          <form onSubmit={handleManualOrderSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label
                  htmlFor="manual-product"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Produkt
                </label>
                <select
                  id="manual-product"
                  value={manualProductId}
                  onChange={(e) => setManualProductId(e.target.value)}
                  className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A]"
                >
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} ({formatNok(product.retailPrice)} · +
                      {formatNok(product.profitPerUnit)} fortjeneste)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="manual-qty"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Antall
                </label>
                <input
                  id="manual-qty"
                  type="number"
                  min={1}
                  max={200}
                  required
                  value={manualQuantity}
                  onChange={(e) =>
                    setManualQuantity(
                      Math.max(1, Math.min(200, Number(e.target.value) || 1))
                    )
                  }
                  className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#0F172A]"
                />
              </div>
            </div>

            {user.role === 'LEADER' && (
              <div>
                <label
                  htmlFor="manual-seller"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Registrer salget på deltaker
                </label>
                <select
                  id="manual-seller"
                  value={manualSellerId}
                  onChange={(e) => setManualSellerId(e.target.value)}
                  className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A]"
                >
                  {dashboard.sellers.map((entry) => (
                    <option key={entry.seller.id} value={entry.seller.id}>
                      {entry.seller.childName} ({entry.seller.name})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="manual-buyer"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Kjøpers navn
                </label>
                <input
                  id="manual-buyer"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  value={manualBuyerName}
                  onChange={(e) => setManualBuyerName(e.target.value)}
                  placeholder="F.eks. Bestemor Astrid"
                  className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#0F172A]"
                />
              </div>

              <div>
                <label
                  htmlFor="manual-phone"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Telefon{' '}
                  <span className="font-normal text-[#475569]">(valgfri)</span>
                </label>
                <input
                  id="manual-phone"
                  type="tel"
                  maxLength={30}
                  value={manualBuyerPhone}
                  onChange={(e) => setManualBuyerPhone(e.target.value)}
                  placeholder="900 12 345"
                  className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#0F172A]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="manual-note"
                className="block text-sm font-semibold text-[#0F172A]"
              >
                Merknad{' '}
                <span className="font-normal text-[#475569]">(valgfri)</span>
              </label>
              <input
                id="manual-note"
                type="text"
                maxLength={500}
                value={manualNote}
                onChange={(e) => setManualNote(e.target.value)}
                placeholder="F.eks. leveres neste tirsdag"
                className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#0F172A]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F8FAFC] px-4 py-3 text-sm">
              <span className="text-[#334155]">
                Salgssum:{' '}
                <strong className="text-[#0F172A]">
                  {formatNok(previewManualRetail)}
                </strong>
              </span>
              <span className="font-semibold text-[#15803D]">
                Fortjeneste til laget: +{formatNok(previewManualProfit)}
              </span>
            </div>

            {manualError && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
              >
                {manualError}
              </div>
            )}

            {manualSuccess && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] px-4 py-3 text-sm font-medium text-[#15803D]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{manualSuccess}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={manualLoading}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-60 cursor-pointer"
            >
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              <span>
                {manualLoading ? 'Lagrer salg...' : 'Lagre manuelt salg'}
              </span>
            </button>
          </form>
        </section>

        {/* Lagleder-panel (kun LEADER) */}
        {user.role === 'LEADER' && (
          <section
            aria-labelledby="leader-panel-heading"
            className="space-y-6 lg:col-span-6"
          >
            {/* 1. Legg til nytt barn */}
            <div className="rounded-2xl border border-[#BFDBFE] bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FDBA74] bg-[#FFF7ED] text-[#EA580C]">
                  <UserPlus className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id="leader-panel-heading"
                    className="text-lg font-bold text-[#0F172A]"
                  >
                    Lagleder: Legg til nytt barn / ny deltaker
                  </h2>
                  <p className="text-xs text-[#475569]">
                    Oppretter konto og genererer automatisk en unik salgsside.
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleCreateSellerSubmit}
                className="mt-5 space-y-3.5"
              >
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="new-child-name"
                      className="block text-sm font-semibold text-[#0F172A]"
                    >
                      Barnets navn
                    </label>
                    <input
                      id="new-child-name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      value={newChildName}
                      onChange={(e) => setNewChildName(e.target.value)}
                      placeholder="F.eks. Lukas Hansen"
                      className="mt-1 block min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#0F172A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="new-guardian-name"
                      className="block text-sm font-semibold text-[#0F172A]"
                    >
                      Foresattes navn
                    </label>
                    <input
                      id="new-guardian-name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={100}
                      value={newGuardianName}
                      onChange={(e) => setNewGuardianName(e.target.value)}
                      placeholder="F.eks. Anne Hansen"
                      className="mt-1 block min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#0F172A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="new-seller-email"
                      className="block text-sm font-semibold text-[#0F172A]"
                    >
                      E-postadresse
                    </label>
                    <input
                      id="new-seller-email"
                      type="email"
                      required
                      maxLength={150}
                      value={newSellerEmail}
                      onChange={(e) => setNewSellerEmail(e.target.value)}
                      placeholder="anne@epost.no"
                      className="mt-1 block min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#0F172A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="new-seller-password"
                      className="block text-sm font-semibold text-[#0F172A]"
                    >
                      Midlertidig passord
                    </label>
                    <input
                      id="new-seller-password"
                      type="text"
                      required
                      minLength={6}
                      maxLength={128}
                      value={newSellerPassword}
                      onChange={(e) => setNewSellerPassword(e.target.value)}
                      className="mt-1 block min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#0F172A]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="new-personal-message"
                    className="block text-sm font-semibold text-[#0F172A]"
                  >
                    Personlig hilsen på salgssiden{' '}
                    <span className="font-normal text-[#475569]">
                      (valgfri)
                    </span>
                  </label>
                  <textarea
                    id="new-personal-message"
                    rows={2}
                    maxLength={400}
                    value={newPersonalMessage}
                    onChange={(e) => setNewPersonalMessage(e.target.value)}
                    placeholder="La stå tom for standard hilsen"
                    className="mt-1 block w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#0F172A]"
                  />
                </div>

                {createSellerError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                  >
                    {createSellerError}
                  </div>
                )}

                {createdSellerResult && (
                  <div
                    role="status"
                    className="space-y-3 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-4"
                  >
                    <div className="flex items-start gap-2 text-sm font-semibold text-[#1D4ED8]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Ny salgsside opprettet for{' '}
                        {createdSellerResult.seller.childName}!
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Link
                        href={createdSellerResult.url}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                      >
                        <span>Åpne {createdSellerResult.url}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <ShareLinkButton
                        path={createdSellerResult.url}
                        shareText={`Hei! Her er den personlige dugnadssiden til ${createdSellerResult.seller.childName}:`}
                        compact
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={createSellerLoading}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-60 cursor-pointer"
                >
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {createSellerLoading
                      ? 'Oppretter deltaker...'
                      : 'Opprett deltaker og salgsside'}
                  </span>
                </button>
              </form>
            </div>

            {/* 2. Oppdater sparemål */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1D4ED8]">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#0F172A]">
                    Oppdater lagets sparemål
                  </h2>
                  <p className="text-xs text-[#475569]">
                    Nåværende mål: {formatNok(dashboard.team.goalAmount)}
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleGoalUpdateSubmit}
                className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end"
              >
                <div className="flex-1">
                  <label
                    htmlFor="team-goal-input"
                    className="block text-sm font-semibold text-[#0F172A]"
                  >
                    Nytt sparemål (kr)
                  </label>
                  <input
                    id="team-goal-input"
                    type="number"
                    min={1000}
                    max={5000000}
                    step={500}
                    required
                    value={goalInput}
                    onChange={(e) => setGoalInput(e.target.value)}
                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-sm text-[#0F172A]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={goalLoading}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#1D4ED8] bg-white px-5 py-2.5 text-sm font-semibold text-[#1D4ED8] transition-colors hover:bg-[#EFF6FF] disabled:opacity-60 cursor-pointer"
                >
                  {goalLoading ? 'Oppdaterer...' : 'Oppdater mål'}
                </button>
              </form>

              {goalError && (
                <p
                  role="alert"
                  className="mt-3 text-sm font-medium text-red-700"
                >
                  {goalError}
                </p>
              )}
              {goalSuccess && (
                <p
                  role="status"
                  className="mt-3 text-sm font-medium text-[#15803D]"
                >
                  {goalSuccess}
                </p>
              )}
            </div>
          </section>
        )}
      </div>

      {/* Lagets oversikt – Alle ungenes bidrag */}
      <section
        aria-labelledby="team-contributions-heading"
        className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2
              id="team-contributions-heading"
              className="text-xl font-bold text-[#0F172A]"
            >
              Lagets oversikt – Alle ungenes bidrag
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Alle deltakere på {dashboard.team.name} og hvor mye hver enkelt har
              tjent inn til felleskassa.
            </p>
          </div>
          <Link
            href={`/lag/${dashboard.team.slug}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-sm font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF]"
          >
            <span>Se offentlig lagside</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobilkort (< md) */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:hidden">
          {dashboard.sellers.map((entry) => {
            const isOwn = entry.seller.id === user.id;
            return (
              <div
                key={entry.seller.id}
                className={`rounded-xl border p-4 ${
                  isOwn
                    ? 'border-[#1D4ED8] bg-[#EFF6FF]/60'
                    : 'border-[#E2E8F0] bg-[#F8FAFC]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-bold text-[#0F172A]">
                      {entry.seller.childName}{' '}
                      {isOwn && (
                        <span className="ml-1 rounded-full bg-[#1D4ED8] px-2 py-0.5 text-[11px] font-semibold text-white">
                          Deg
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-[#475569]">{entry.seller.name}</p>
                  </div>
                  <p className="text-base font-bold text-[#15803D]">
                    {formatNok(entry.totalProfit)}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-[#334155]">
                  <span>{entry.totalPacks} pakker solgt</span>
                  <span>{entry.shareOfTeamProfitPercent} % av laget</span>
                </div>
                <div className="mt-3">
                  <Link
                    href={`/selger/${entry.seller.sellerSlug}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#1D4ED8]/30 bg-white px-3 py-2 text-xs font-semibold text-[#1D4ED8]"
                  >
                    <span>Åpne salgsside</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Skrivebordstabell (>= md) */}
        <div className="mt-5 hidden overflow-x-auto md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] text-xs font-semibold uppercase tracking-wide text-[#475569]">
                <th className="py-3 pr-4">Deltaker</th>
                <th className="py-3 px-4">Foresatt / kontakt</th>
                <th className="py-3 px-4 text-right">Pakker</th>
                <th className="py-3 px-4 text-right">Bidrag til laget</th>
                <th className="py-3 px-4 text-right">Andel</th>
                <th className="py-3 pl-4 text-right">Unik salgsside</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {dashboard.sellers.map((entry) => {
                const isOwn = entry.seller.id === user.id;
                return (
                  <tr
                    key={entry.seller.id}
                    className={isOwn ? 'bg-[#EFF6FF]/70' : 'hover:bg-[#F8FAFC]'}
                  >
                    <td className="py-3.5 pr-4 font-semibold text-[#0F172A]">
                      <span>{entry.seller.childName}</span>
                      {isOwn && (
                        <span className="ml-2 rounded-full bg-[#1D4ED8] px-2 py-0.5 text-[11px] font-semibold text-white">
                          Ditt barn
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-[#475569]">
                      {entry.seller.name}
                    </td>
                    <td className="py-3.5 px-4 text-right font-medium text-[#0F172A]">
                      {entry.totalPacks} stk
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-[#15803D]">
                      {formatNok(entry.totalProfit)}
                    </td>
                    <td className="py-3.5 px-4 text-right text-[#334155]">
                      {entry.shareOfTeamProfitPercent} %
                    </td>
                    <td className="py-3.5 pl-4 text-right">
                      <Link
                        href={`/selger/${entry.seller.sellerSlug}`}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#1D4ED8]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] hover:bg-[#EFF6FF]"
                      >
                        <span>/selger/{entry.seller.sellerSlug}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Innkomne bestillinger */}
      <section
        aria-labelledby="orders-list-heading"
        className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <ClipboardList
              className="h-5 w-5 text-[#1D4ED8]"
              aria-hidden="true"
            />
            <div>
              <h2
                id="orders-list-heading"
                className="text-xl font-bold text-[#0F172A]"
              >
                {user.role === 'LEADER' && orderTab === 'team'
                  ? 'Alle lagets bestillinger'
                  : 'Dine innkomne bestillinger'}
              </h2>
              <p className="text-xs text-[#475569]">
                Viser både nettbestillinger via salgsside og registrerte
                dørsalg.
              </p>
            </div>
          </div>

          {user.role === 'LEADER' && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setOrderTab('mine')}
                className={`min-h-[44px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  orderTab === 'mine'
                    ? 'bg-[#1D4ED8] text-white'
                    : 'border border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#EFF6FF]'
                }`}
              >
                Dine ({myOrders.length})
              </button>
              <button
                type="button"
                onClick={() => setOrderTab('team')}
                className={`min-h-[44px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  orderTab === 'team'
                    ? 'bg-[#1D4ED8] text-white'
                    : 'border border-[#E2E8F0] bg-white text-[#334155] hover:bg-[#EFF6FF]'
                }`}
              >
                Hele laget ({teamOrders.length})
              </button>
            </div>
          )}
        </div>

        {displayedOrders.length === 0 ? (
          <div className="mt-5 rounded-xl border border-dashed border-[#BFDBFE] bg-[#F8FAFC] p-6 text-center text-sm text-[#475569]">
            Ingen bestillinger registrert ennå. Del salgssiden din eller legg
            inn et manuelt salg ovenfor.
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {displayedOrders.map((order) => {
              const sellerInfo = sellerLookup.get(order.sellerId);
              return (
                <article
                  key={order.id}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-[#0F172A]">
                          {order.buyerName}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            order.source === 'WEB_LINK'
                              ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                              : 'border border-[#FDBA74] bg-[#FFF7ED] text-[#9A3412]'
                          }`}
                        >
                          {order.source === 'WEB_LINK'
                            ? 'Nettlenke'
                            : 'Manuelt salg'}
                        </span>
                        {user.role === 'LEADER' &&
                          orderTab === 'team' &&
                          sellerInfo && (
                            <span className="text-xs font-medium text-[#475569]">
                              via {sellerInfo.childName}
                            </span>
                          )}
                      </div>
                      <p className="mt-1 text-xs text-[#475569]">
                        {formatNorwegianDate(order.createdAt)}
                        {order.buyerPhone ? ` · Tlf: ${order.buyerPhone}` : ''}
                        {order.deliveryNote ? ` · «${order.deliveryNote}»` : ''}
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-base font-bold text-[#15803D]">
                        +{formatNok(order.totalProfit)} til laget
                      </p>
                      <p className="text-xs text-[#475569]">
                        Ordreverdi: {formatNok(order.totalRetail)}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-3 flex flex-wrap gap-2">
                    {order.items.map((item, idx) => (
                      <li
                        key={`${order.id}-${item.productId}-${idx}`}
                        className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-medium text-[#334155]"
                      >
                        {item.quantity} × {item.productName ?? item.productId}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
