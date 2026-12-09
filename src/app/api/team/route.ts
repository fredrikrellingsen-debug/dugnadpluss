import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { getUserById, updateTeamGoal } from '@/lib/store';
import { updateTeamGoalSchema } from '@/lib/validation';

export async function PATCH(request: NextRequest) {
  try {
    const session = await getSessionUser();
    if (!session) {
      return NextResponse.json({ error: 'Ikke innlogget.' }, { status: 401 });
    }

    const currentUser = getUserById(session.id);
    if (!currentUser) {
      return NextResponse.json({ error: 'Sesjonen er utløpt.' }, { status: 401 });
    }

    if (currentUser.role !== 'LEADER') {
      return NextResponse.json(
        { error: 'Kun lagleder kan oppdatere sparemålet.' },
        { status: 403 }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'Ugyldig forespørsel (JSON).' },
        { status: 400 }
      );
    }

    const parsed = updateTeamGoalSchema.safeParse(body);
    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? 'Ugyldig sparemål.';
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const team = updateTeamGoal(currentUser.teamId, parsed.data.goalAmount);
    return NextResponse.json({ team }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: 'Kunne ikke oppdatere sparemålet.' },
      { status: 500 }
    );
  }
}
