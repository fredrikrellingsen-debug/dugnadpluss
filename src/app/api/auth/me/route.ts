import { NextResponse } from 'next/server';
import { clearSessionCookie, getSessionUser } from '@/lib/auth';
import {
  getOrdersForSeller,
  getOrdersForTeam,
  getTeamDashboard,
  getUserById,
  toSessionUser,
} from '@/lib/store';

export async function GET() {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: 'Ikke innlogget.' }, { status: 401 });
    }

    const user = getUserById(session.id);
    if (!user) {
      await clearSessionCookie();
      return NextResponse.json({ error: 'Sesjonen er utløpt.' }, { status: 401 });
    }

    const sessionUser = toSessionUser(user);
    const dashboard = getTeamDashboard(user.teamId);
    const myStats = dashboard?.sellers.find((s) => s.seller.id === user.id) ?? null;
    const myOrders = getOrdersForSeller(user.id);

    if (user.role === 'LEADER') {
      const teamOrders = getOrdersForTeam(user.teamId);
      return NextResponse.json(
        {
          user: sessionUser,
          dashboard,
          myStats,
          myOrders,
          teamOrders,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        user: sessionUser,
        dashboard,
        myStats,
        myOrders,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Kunne ikke hente brukerdata.' },
      { status: 500 }
    );
  }
}
