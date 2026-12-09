import { NextRequest, NextResponse } from 'next/server';
import { createLead } from '@/lib/store';
import { createLeadSchema } from '@/lib/validation';

export async function POST(request: NextRequest) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'Ugyldig forespørsel (JSON).' },
        { status: 400 }
      );
    }

    const parsed = createLeadSchema.safeParse(body);
    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? 'Kontroller feltene i skjemaet.';
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json(
        { error: 'Forespørselen ble avvist.' },
        { status: 400 }
      );
    }

    const lead = createLead({
      teamName: parsed.data.teamName,
      contactName: parsed.data.contactName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      memberCount: parsed.data.memberCount,
      goalAmount: parsed.data.goalAmount,
      message: parsed.data.message,
    });

    return NextResponse.json({ lead }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Kunne ikke sende inn forespørselen. Prøv igjen senere.' },
      { status: 500 }
    );
  }
}
