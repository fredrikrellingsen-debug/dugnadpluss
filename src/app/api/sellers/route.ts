import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import { createSeller, getUserById } from '@/lib/store';
import { createSellerSchema } from '@/lib/validation';

export async function POST(request: NextRequest) {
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
        { error: 'Kun lagleder kan legge til nye deltakere.' },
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

    const parsed = createSellerSchema.safeParse(body);
    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? 'Kontroller feltene for ny deltaker.';
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    try {
      const seller = createSeller(currentUser.teamId, {
        childName: parsed.data.childName,
        name: parsed.data.name,
        email: parsed.data.email,
        password: parsed.data.password,
        personalMessage: parsed.data.personalMessage,
      });

      return NextResponse.json(
        {
          seller,
          url: `/selger/${seller.sellerSlug}`,
        },
        { status: 201 }
      );
    } catch (err) {
      if (err instanceof Error && err.message === 'EMAIL_EXISTS') {
        return NextResponse.json(
          { error: 'Det finnes allerede en konto med denne e-postadressen.' },
          { status: 409 }
        );
      }
      return NextResponse.json(
        { error: 'Kunne ikke opprette deltakeren.' },
        { status: 400 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: 'Det oppstod en feil ved oppretting av deltaker.' },
      { status: 500 }
    );
  }
}
