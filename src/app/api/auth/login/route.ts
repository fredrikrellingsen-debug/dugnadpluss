import { NextRequest, NextResponse } from 'next/server';
import { setSessionCookie, verifyPassword } from '@/lib/auth';
import { getUserByEmail, toSessionUser } from '@/lib/store';
import { loginSchema } from '@/lib/validation';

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

    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message ?? 'Ugyldig innlogging.';
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const user = getUserByEmail(parsed.data.email);
    if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
      return NextResponse.json(
        { error: 'Feil e-postadresse eller passord.' },
        { status: 401 }
      );
    }

    const sessionUser = toSessionUser(user);
    await setSessionCookie(sessionUser);

    return NextResponse.json({ user: sessionUser }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: 'Kunne ikke logge inn akkurat nå. Prøv igjen senere.' },
      { status: 500 }
    );
  }
}
