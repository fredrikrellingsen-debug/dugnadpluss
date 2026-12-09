'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { formatNok } from '@/lib/products';

interface LeadResponse {
  lead?: {
    id: string;
    teamName: string;
    contactName: string;
    email: string;
    memberCount: number;
    goalAmount: number;
  };
  error?: string;
}

export function LeadForm() {
  const [teamName, setTeamName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [memberCount, setMemberCount] = useState('20');
  const [goalAmount, setGoalAmount] = useState('35000');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedLead, setSubmittedLead] = useState<LeadResponse['lead'] | null>(
    null
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const parsedMembers = Number(memberCount);
    const parsedGoal = Number(goalAmount);

    if (teamName.trim().length < 2) {
      setErrorMessage('Skriv inn navn på lag, klasse eller forening (minst 2 tegn).');
      return;
    }
    if (contactName.trim().length < 2) {
      setErrorMessage('Skriv inn navn på kontaktperson (minst 2 tegn).');
      return;
    }
    if (!email.includes('@') || email.trim().length < 5) {
      setErrorMessage('Skriv inn en gyldig e-postadresse.');
      return;
    }
    if (phone.trim().length < 6) {
      setErrorMessage('Skriv inn et gyldig telefonnummer (minst 6 siffer/tegn).');
      return;
    }
    if (!Number.isInteger(parsedMembers) || parsedMembers < 1 || parsedMembers > 1000) {
      setErrorMessage('Antall deltakere må være et heltall mellom 1 og 1 000.');
      return;
    }
    if (
      !Number.isInteger(parsedGoal) ||
      parsedGoal < 1000 ||
      parsedGoal > 5000000
    ) {
      setErrorMessage('Ønsket sparemål må være mellom 1 000 kr og 5 000 000 kr.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          teamName: teamName.trim(),
          contactName: contactName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          memberCount: parsedMembers,
          goalAmount: parsedGoal,
          message: message.trim(),
          website,
        }),
      });

      const data = (await response.json()) as LeadResponse;
      if (!response.ok || !data.lead) {
        setErrorMessage(
          data.error ?? 'Kunne ikke sende inn forespørselen. Kontroller feltene og prøv igjen.'
        );
        return;
      }

      setSubmittedLead(data.lead);
    } catch {
      setErrorMessage(
        'Nettverksfeil under innsending. Kontroller tilkoblingen og prøv igjen.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submittedLead) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-[#BFDBFE] bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#1D4ED8]">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2 className="mt-4 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#0F172A]">
          Takk! Vi har mottatt forespørselen for {submittedLead.teamName}
        </h2>
        <p className="mt-2 text-base leading-relaxed text-[#334155]">
          Vi gjør klar lagprofilen og sender oppstartsdetaljer til{' '}
          <span className="font-semibold text-[#0F172A]">{submittedLead.email}</span>.
          Kontaktperson: {submittedLead.contactName}.
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[#475569]">Antall deltakere</dt>
            <dd className="font-bold text-[#0F172A]">{submittedLead.memberCount} stk</dd>
          </div>
          <div>
            <dt className="text-[#475569]">Ønsket sparemål</dt>
            <dd className="font-bold text-[#15803D]">
              {formatNok(submittedLead.goalAmount)}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/min-side"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
          >
            <span>Test lagportalen på Min side</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmittedLead(null);
              setTeamName('');
              setContactName('');
              setEmail('');
              setPhone('');
              setMessage('');
            }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#EFF6FF]"
          >
            Send ny forespørsel
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="font-[family-name:var(--font-plus-jakarta)] text-2xl font-bold text-[#0F172A]">
        Registrer ditt lag eller din klasse
      </h2>
      <p className="mt-1.5 text-sm text-[#475569]">
        Uforpliktende oppstart — ingen forskuddsbetaling. Vi setter opp egen lagside og
        unike salgssider for hvert enkelt barn.
      </p>

      {/* Honeypot-felt mot automatisert spam */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="lead-website">Nettsted (la stå tomt)</label>
        <input
          id="lead-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-[#991B1B]"
        >
          {errorMessage}
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="lead-team-name"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            Lag, skoleklasse eller forening *
          </label>
          <input
            id="lead-team-name"
            name="teamName"
            type="text"
            required
            placeholder="F.eks. Kolbotn J2012 Håndball eller 10B Nordseter"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="lead-contact-name"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            Kontaktperson *
          </label>
          <input
            id="lead-contact-name"
            name="contactName"
            type="text"
            required
            placeholder="Fornavn og etternavn"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="lead-phone"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            Telefonnummer *
          </label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            required
            placeholder="+47 900 00 000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="lead-email"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            E-postadresse *
          </label>
          <input
            id="lead-email"
            name="email"
            type="email"
            required
            placeholder="navn@eksempel.no"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="lead-member-count"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            Antall barn / deltakere *
          </label>
          <input
            id="lead-member-count"
            name="memberCount"
            type="number"
            min={1}
            max={1000}
            required
            value={memberCount}
            onChange={(e) => setMemberCount(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="lead-goal-amount"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            Ønsket sparemål (kr) *
          </label>
          <input
            id="lead-goal-amount"
            name="goalAmount"
            type="number"
            min={1000}
            max={5000000}
            step={500}
            required
            value={goalAmount}
            onChange={(e) => setGoalAmount(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="lead-message"
            className="block text-sm font-semibold text-[#0F172A]"
          >
            Melding eller ønskede produkter (valgfritt)
          </label>
          <textarea
            id="lead-message"
            name="message"
            rows={4}
            maxLength={1000}
            placeholder="Fortell gjerne når dere ønsker å starte, eller om dere har spørsmål om produktene."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#C2410C] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span>Sender forespørsel...</span>
            </>
          ) : (
            <>
              <span>Send uforpliktende bestilling</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </>
          )}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-xs text-[#475569]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
          <span>
            Ved innsending behandles kontaktdata kun for å følge opp dugnaden. Les vår{' '}
            <Link href="/personvern" className="font-semibold text-[#1D4ED8] underline">
              personvernerklæring
            </Link>
            .
          </span>
        </p>
      </div>
    </form>
  );
}
