"use client";
/**
 * CookieBanner — banner de consentimento de cookies persistido em cookie
 * próprio (não localStorage). Adaptado de cuicui.day (application-ui/
 * cookie-banner/simple-cookie-banner), MIT.
 *
 * Adaptações:
 * - `useCookie` da origem -> `useCookies` já portado em
 *   `@/hooks/cn/use-cookies` (mesmo shape `[valor, set, remove]`, batch
 *   cuicui-hooks-03).
 * - O botão "Decline" da origem não tinha `onClick` (no-op — o banner nunca
 *   fechava ao recusar). Corrigido aqui: recusar grava consentimento
 *   somente-essencial e fecha o banner, chamando `onDecline`.
 * - Paleta bruta (`bg-white dark:bg-neutral-950`, `border-neutral-100
 *   dark:border-neutral-800`, `text-neutral-500`) -> `bg-raised`/
 *   `border-rule`/`text-muted`; `text-blue-500` (ações) -> `text-patina`.
 * - `rounded-2xl` -> `rounded-(--radius-2xl)`; `text-sm` -> `.body-callout`.
 * - Spring `{ damping: 20, stiffness: 300 }` não bate com nenhum preset
 *   local (`springGentle`=150/25, `springSnappy`=350/25) — mantido como
 *   constante nomeada por ser mais rígido que gentle e mais suave que
 *   snappy, fiel à sensação original (mesmo critério do `ISLAND_SPRING`
 *   em DynamicIslandNotification.tsx).
 */
import { AnimatePresence, motion } from "motion/react";

import { useCookies } from "@/hooks/cn/use-cookies";
import { cn } from "@/lib/utils";

import type { CookieBannerProps } from "./cookie-banner.types";

interface ConsentValue {
  consent: boolean;
  marketing: boolean;
}

const DEFAULT_CONSENT: ConsentValue = { consent: false, marketing: false };

// não bate com nenhum preset de @/lib/motion (springs daqui são
// stiffness/damping, mas nenhum combina 20/300) — ver nota de adaptação acima
const COOKIE_BANNER_SPRING = { type: "spring" as const, damping: 20, stiffness: 300 };

export function CookieBanner({
  cookieName = "kikito_cookie_consent",
  children,
  className,
  onAccept,
  onDecline,
}: CookieBannerProps) {
  const [consentValue, setConsentValue, removeConsent] = useCookies<ConsentValue>(cookieName, DEFAULT_CONSENT, {
    days: 365,
    sameSite: "lax",
    secure: true,
  });

  return (
    <>
      <AnimatePresence>
        {!consentValue.consent && (
          <motion.dialog
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            aria-describedby="cookie-banner-description"
            aria-labelledby="cookie-banner-title"
            className={cn(
              "z-50 flex flex-col gap-(--spacing-lg) rounded-(--radius-2xl) border-(length:--border-width-hairline) border-rule bg-raised p-(--spacing-lg) text-foreground shadow-lg md:max-w-96",
              className
            )}
            exit={{ opacity: 0, y: 20 }}
            initial={{ opacity: 0, y: 20, scale: 0.9, filter: "blur(4px)" }}
            open
            transition={COOKIE_BANNER_SPRING}
          >
            <p className="sr-only" id="cookie-banner-title">
              Consentimento de cookies
            </p>
            <p className="body-callout text-muted" id="cookie-banner-description">
              {children ?? "Usamos cookies para entender como você usa o produto e melhorar sua experiência."}
            </p>
            <div className="flex flex-row flex-wrap items-center gap-(--spacing-lg)">
              <button
                className="body-callout font-medium text-patina hover:underline"
                onClick={() => {
                  setConsentValue({ consent: true, marketing: true });
                  onAccept?.(true);
                }}
                type="button"
              >
                Aceitar
              </button>
              <button
                className="body-callout font-medium text-patina hover:underline"
                onClick={() => {
                  setConsentValue({ consent: true, marketing: false });
                  onAccept?.(false);
                }}
                type="button"
              >
                Aceitar somente essenciais
              </button>
              <button
                className="body-callout font-medium text-muted hover:text-foreground"
                onClick={() => {
                  setConsentValue({ consent: true, marketing: false });
                  onDecline?.();
                }}
                type="button"
              >
                Recusar
              </button>
            </div>
          </motion.dialog>
        )}
      </AnimatePresence>

      {consentValue.consent && (
        <button
          className={cn(
            "mt-(--spacing-sm) rounded-(--radius-md) bg-graphite px-(--spacing-lg) py-(--spacing-sm) body-callout text-foreground hover:bg-graphite-2",
            className
          )}
          onClick={() => removeConsent()}
          type="button"
        >
          Redefinir consentimento de cookies
        </button>
      )}
    </>
  );
}
