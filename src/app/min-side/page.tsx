import type { Metadata } from 'next';
import { PortalClient } from '@/components/PortalClient';
import { getSessionUser } from '@/lib/auth';
import { PRODUCTS } from '@/lib/products';
import {
  getOrdersForSeller,
  getOrdersForTeam,
  getTeamDashboard,
  getUserById,
  toSessionUser,
} from '@/lib/store';
import type {
  OrderRecord,
  SellerStats,
  SessionUser,
  TeamDashboardData,
} from '@/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Min side – Lagportal',
  description:
    'Innlogget dugnadsportal for foreldre, deltakere og lagleder. Se lagets totale fortjeneste, fremgang mot sparemålet og eget bidrag.',
};

export default async function MinSidePage() {
  const session = await getSessionUser();

  let initialUser: SessionUser | null = null;
  let initialDashboard: TeamDashboardData | null = null;
  let initialMyStats: SellerStats | null = null;
  let initialMyOrders: OrderRecord[] = [];
  let initialTeamOrders: OrderRecord[] = [];

  if (session) {
    const userRecord = getUserById(session.id);
    if (userRecord) {
      initialUser = toSessionUser(userRecord);
      initialDashboard = getTeamDashboard(userRecord.teamId);
      initialMyStats =
        initialDashboard?.sellers.find((s) => s.seller.id === userRecord.id) ??
        null;
      initialMyOrders = getOrdersForSeller(userRecord.id);
      if (userRecord.role === 'LEADER') {
        initialTeamOrders = getOrdersForTeam(userRecord.teamId);
      }
    }
  }

  return (
    <main
      id="hovedinnhold"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <PortalClient
        initialUser={initialUser}
        initialDashboard={initialDashboard}
        initialMyStats={initialMyStats}
        initialMyOrders={initialMyOrders}
        initialTeamOrders={initialTeamOrders}
        products={PRODUCTS}
      />
    </main>
  );
}
