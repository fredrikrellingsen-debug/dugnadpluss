import { NextRequest, NextResponse } from 'next/server';
import { getSessionUser } from '@/lib/auth';
import {
  createOrder,
  getSellerBySlug,
  getUserById,
} from '@/lib/store';
import { createManualOrderSchema, createOrderSchema } from '@/lib/validation';

export async function POST(request: NextRequest) {
  try {
    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'Ugyldig forespørsel (JSON).' },
        { status: 400 }
      );
    }

    const bodyRecord =
      typeof rawBody === 'object' && rawBody !== null
        ? (rawBody as Record<string, unknown>)
        : {};

    if (bodyRecord.source === 'MANUAL') {
      const session = await getSessionUser();
      if (!session) {
        return NextResponse.json(
          { error: 'Du må være innlogget for å registrere manuelle salg.' },
          { status: 401 }
        );
      }

      const currentUser = getUserById(session.id);
      if (!currentUser) {
        return NextResponse.json(
          { error: 'Sesjonen er ugyldig.' },
          { status: 401 }
        );
      }

      const parsed = createManualOrderSchema.safeParse(rawBody);
      if (!parsed.success) {
        const firstError =
          parsed.error.issues[0]?.message ?? 'Ugyldige bestillingsdata.';
        return NextResponse.json({ error: firstError }, { status: 400 });
      }

      let targetSellerId = currentUser.id;
      if (parsed.data.sellerId && parsed.data.sellerId !== currentUser.id) {
        if (currentUser.role !== 'LEADER') {
          return NextResponse.json(
            { error: 'Du kan bare registrere salg for din egen deltakerkonto.' },
            { status: 403 }
          );
        }

        const targetUser = getUserById(parsed.data.sellerId);
        if (!targetUser || targetUser.teamId !== currentUser.teamId) {
          return NextResponse.json(
            { error: 'Fant ikke valgt deltaker på ditt lag.' },
            { status: 403 }
          );
        }
        targetSellerId = targetUser.id;
      }

      try {
        const order = createOrder({
          teamId: currentUser.teamId,
          sellerId: targetSellerId,
          buyerName: parsed.data.buyerName,
          buyerEmail: parsed.data.buyerEmail,
          buyerPhone: parsed.data.buyerPhone,
          deliveryNote: parsed.data.deliveryNote,
          source: 'MANUAL',
          items: parsed.data.items,
        });

        return NextResponse.json({ order }, { status: 201 });
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Kunne ikke lagre bestillingen.';
        return NextResponse.json({ error: message }, { status: 400 });
      }
    }

    const parsed = createOrderSchema.safeParse(rawBody);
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

    const sellerInfo = getSellerBySlug(parsed.data.sellerSlug);
    if (!sellerInfo) {
      return NextResponse.json(
        { error: 'Fant ikke selgersiden for denne bestillingen.' },
        { status: 404 }
      );
    }

    try {
      const order = createOrder({
        teamId: sellerInfo.team.id,
        sellerId: sellerInfo.seller.id,
        buyerName: parsed.data.buyerName,
        buyerEmail: parsed.data.buyerEmail,
        buyerPhone: parsed.data.buyerPhone,
        deliveryNote: parsed.data.deliveryNote,
        source: 'WEB_LINK',
        items: parsed.data.items,
      });

      return NextResponse.json({ order }, { status: 201 });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Kunne ikke opprette bestillingen.';
      return NextResponse.json({ error: message }, { status: 400 });
    }
  } catch {
    return NextResponse.json(
      { error: 'Det oppstod en feil ved behandling av bestillingen.' },
      { status: 500 }
    );
  }
}
