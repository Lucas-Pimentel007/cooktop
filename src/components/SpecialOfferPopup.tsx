import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { CONFIG } from '../config';
import { POPUP_BENEFITS } from '../data/salesContent';
import { buildCheckoutUrl, trackInitiateCheckout } from '../utils/tracking';
import { SmartImage } from './SmartImage';

interface SpecialOfferPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SpecialOfferPopup({ isOpen, onClose }: SpecialOfferPopupProps) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const hasOfertaLink = CONFIG.checkout.ofertaEspecial.trim() !== '';
  const hasBasicoLink = CONFIG.checkout.basico.trim() !== '';
  const ofertaHref = buildCheckoutUrl(CONFIG.checkout.ofertaEspecial);
  const basicoHref = buildCheckoutUrl(CONFIG.checkout.basico);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-special-offer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-[460px] max-h-[92dvh] overflow-y-auto rounded-2xl border-2 border-[#B5ED3D] bg-white p-5 sm:p-7 text-[#10243D] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar oferta especial"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-[#10243D] transition-colors hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10243D] cursor-pointer"
        >
          <X className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
        </button>

        <div className="text-center pr-6 pl-6">
          <span className="inline-block rounded-md bg-[#D91E21] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
            OFERTA ESPECIAL
          </span>

          <h3
            id="popup-special-offer-title"
            className="mt-3 text-lg sm:text-xl font-black uppercase leading-tight text-[#10243D]"
          >
            ESPERE! QUE TAL LEVAR O MATERIAL COMPLETO POR MENOS?
          </h3>

          <p className="mt-2 text-xs sm:text-sm font-medium text-[#596274]">
            Por apenas R$ 5,00 a mais, você leva as 52 fichas de diagnóstico e todos os 5 bônus exclusivos!
          </p>
        </div>

        <div className="my-4 flex justify-center">
          <SmartImage
            src={CONFIG.imagens.mockupPopup}
            srcSet="/images/mockup-hero-480.webp 420w, /images/mockup-hero.webp 665w"
            sizes="(max-width: 640px) 176px, 220px"
            width={665}
            height={665}
            alt="Mockup completo dos 52 Diagnósticos Visuais de Cooktop de Indução com os 5 bônus"
            placeholderLabel="Mockup Completo (Popup)"
            className="h-36 sm:h-44 w-auto object-contain"
            fallbackClassName="h-36 w-56"
          />
        </div>

        <ul className="space-y-1.5 text-xs sm:text-sm text-[#10243D]">
          {POPUP_BENEFITS.map((benefit) => (
            <li key={benefit} className="flex items-start gap-2">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#1B8733] stroke-[3]"
                aria-hidden="true"
              />
              <span className="font-medium">{benefit}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 rounded-xl bg-[#F7F7F7] px-4 py-3 text-center">
          <p className="text-xs sm:text-sm font-medium text-[#596274] line-through">
            De R$ 27,90
          </p>
          <p className="mt-0.5 text-xs font-bold uppercase tracking-wide text-[#10243D]">
            Por apenas
          </p>
          <p className="text-3xl sm:text-4xl font-black text-[#1B8733] tabular-nums leading-none mt-1">
            R$ 22,90
          </p>
          <p className="mt-2 text-xs font-extrabold uppercase tracking-wide text-[#1A3654]">
            ECONOMIZE R$ 5,00 NO PLANO COMPLETO
          </p>
          <p className="mt-0.5 text-[11px] sm:text-xs text-[#596274]">
            Pagamento único, sem mensalidades.
          </p>
        </div>

        <div className="mt-4 space-y-3 text-center">
          {hasOfertaLink ? (
            <a
              href={ofertaHref}
              onClick={() =>
                trackInitiateCheckout(17.9, 'Plano Completo Oferta Especial')
              }
              className="flex w-full items-center justify-center rounded-xl bg-[#1B8733] px-4 py-3.5 text-sm sm:text-base font-bold uppercase tracking-wide text-white shadow-[0_6px_18px_rgba(27,135,51,0.35)] transition-all duration-150 hover:bg-[#16722B] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B5ED3D] cursor-pointer min-h-[48px] no-underline"
            >
              SIM! QUERO O COMPLETO POR R$ 22,90
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="w-full rounded-xl bg-[#1B8733]/60 px-4 py-3.5 text-sm sm:text-base font-bold uppercase tracking-wide text-white cursor-not-allowed min-h-[48px]"
            >
              SIM! QUERO O COMPLETO POR R$ 22,90
            </button>
          )}

          {!hasOfertaLink && (
            <p className="text-[11px] text-[#D91E21]">
              Link de checkout da oferta especial precisa ser inserido em CONFIG.checkout.ofertaEspecial.
            </p>
          )}

          {hasBasicoLink ? (
            <a
              href={basicoHref}
              onClick={() => trackInitiateCheckout(5.9, 'Plano Básico')}
              className="block w-full py-1.5 text-xs sm:text-[13px] font-semibold text-[#596274] underline underline-offset-2 transition-colors hover:text-[#10243D] cursor-pointer"
            >
              Não, obrigado. Prefiro continuar com o Plano Básico de R$ 17,90.
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="block w-full py-1.5 text-xs sm:text-[13px] font-semibold text-[#596274]/60 underline underline-offset-2 cursor-not-allowed"
            >
              Não, obrigado. Prefiro continuar com o Plano Básico de R$ 17,90.
            </button>
          )}

          {!hasBasicoLink && (
            <p className="text-[11px] text-[#D91E21]">
              Link de checkout do Plano Básico precisa ser inserido em CONFIG.checkout.basico.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
