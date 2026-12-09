'use client';

import { useEffect, useState } from 'react';
import { Check, Copy, MessageSquare, Share2 } from 'lucide-react';

interface ShareLinkButtonProps {
  path?: string;
  shareText?: string;
  label?: string;
  compact?: boolean;
  className?: string;
}

export function ShareLinkButton({
  path,
  shareText = 'Hei! Støtt dugnaden vår ved å bestille nyttige hverdagsvarer her:',
  label = 'Kopier salgslenke',
  compact = false,
  className = '',
}: ShareLinkButtonProps) {
  const [copied, setCopied] = useState(false);
  const [resolvedUrl, setResolvedUrl] = useState<string>(path ?? '');

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    if (path) {
      const normalizedPath = path.startsWith('/') ? path : `/${path}`;
      setResolvedUrl(`${window.location.origin}${normalizedPath}`);
    } else {
      setResolvedUrl(window.location.href);
    }
  }, [path]);

  async function handleCopy() {
    const targetUrl =
      resolvedUrl ||
      (typeof window !== 'undefined' ? window.location.href : path ?? '');
    if (!targetUrl) {
      return;
    }

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(targetUrl);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = targetUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => setCopied(false), 3000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const smsBody = resolvedUrl ? `${shareText} ${resolvedUrl}` : shareText;
  const smsHref = `sms:?body=${encodeURIComponent(smsBody)}`;

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl font-semibold transition-colors cursor-pointer ${
          copied
            ? 'bg-[#0F4C3A] text-white'
            : 'border border-[#0F4C3A]/25 bg-white text-[#0F4C3A] hover:bg-[#F1F5F3]'
        } ${compact ? 'px-3.5 py-2 text-sm' : 'px-4 py-2.5 text-sm sm:text-base'}`}
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Lenke kopiert!</span>
          </>
        ) : (
          <>
            {compact ? (
              <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{label}</span>
          </>
        )}
      </button>

      <a
        href={smsHref}
        className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#D97706]/35 bg-[#FFFBEB] font-semibold text-[#92400E] transition-colors hover:bg-[#FEF3C7] ${
          compact ? 'px-3.5 py-2 text-sm' : 'px-4 py-2.5 text-sm sm:text-base'
        }`}
      >
        <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Del via SMS</span>
      </a>

      <span className="sr-only" aria-live="polite">
        {copied ? 'Salgslenken ble kopiert til utklippstavlen.' : ''}
      </span>
    </div>
  );
}
