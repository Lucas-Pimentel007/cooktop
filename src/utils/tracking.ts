import { META_PIXEL_ID } from '../config';

declare global {
  interface Window {
    pixelId?: string;
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: unknown;
    __metaPixelInitialized?: boolean;
    __urlParamPropagatorInstalled?: boolean;
  }
}

/**
 * Inicializa o Meta Pixel uma única vez caso META_PIXEL_ID esteja configurado.
 */
export function initMetaPixel(): void {
  if (typeof window === 'undefined') return;
  const pixelId = META_PIXEL_ID.trim();
  if (!pixelId || window.__metaPixelInitialized) return;

  window.__metaPixelInitialized = true;

  if (!window.fbq) {
    const fbqFn = function (...args: unknown[]) {
      if (fbqFn.callMethod) {
        fbqFn.callMethod(...args);
      } else {
        fbqFn.queue?.push(args);
      }
    } as NonNullable<Window['fbq']>;

    fbqFn.push = fbqFn;
    fbqFn.loaded = true;
    fbqFn.version = '2.0';
    fbqFn.queue = [];
    window.fbq = fbqFn;
    if (!window._fbq) window._fbq = fbqFn;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    const firstScript = document.getElementsByTagName('script')[0];
    firstScript?.parentNode?.insertBefore(script, firstScript);
  }

  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');
}

/**
 * Dispara InitiateCheckout apenas quando o visitante clica para ir efetivamente ao checkout.
 */
export function trackInitiateCheckout(value: number, planName: string): void {
  if (typeof window === 'undefined') return;
  const pixelId = META_PIXEL_ID.trim();
  if (!pixelId || typeof window.fbq !== 'function') return;

  window.fbq('track', 'InitiateCheckout', {
    currency: 'BRL',
    value,
    content_name: planName,
  });
}

/**
 * Preserva todos os parâmetros da URL atual (window.location.search) ao montar URLs de destino,
 * mantendo intactos os parâmetros já existentes no destino.
 */
export function buildCheckoutUrl(baseUrl: string): string {
  if (!baseUrl || !baseUrl.trim()) return '';
  if (typeof window === 'undefined') return baseUrl;

  const trimmed = baseUrl.trim();
  if (
    trimmed.startsWith('#') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('javascript:')
  ) {
    return trimmed;
  }

  try {
    const targetUrl = new URL(trimmed, window.location.origin);
    const currentParams = new URLSearchParams(window.location.search);

    currentParams.forEach((value, key) => {
      if (!targetUrl.searchParams.has(key)) {
        targetUrl.searchParams.set(key, value);
      }
    });

    return targetUrl.toString();
  } catch {
    return trimmed;
  }
}

/**
 * Garante propagação automática de window.location.search em links <a>, formulários <form>
 * e <iframe> de checkout sem interceptar ou cancelar o clique real do usuário.
 */
export function installUrlParamPropagator(): void {
  if (typeof window === 'undefined' || window.__urlParamPropagatorInstalled) return;
  window.__urlParamPropagatorInstalled = true;

  const syncAnchorParams = (anchor: HTMLAnchorElement) => {
    const rawHref = anchor.getAttribute('href');
    if (!rawHref || rawHref.startsWith('#')) return;
    const updated = buildCheckoutUrl(rawHref);
    if (updated && anchor.href !== updated) {
      anchor.href = updated;
    }
  };

  const syncAllLinksAndFrames = () => {
    if (!window.location.search) return;

    document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach(syncAnchorParams);

    document.querySelectorAll<HTMLIFrameElement>('iframe[src]').forEach((iframe) => {
      const src = iframe.getAttribute('src');
      if (!src || src === 'about:blank') return;
      const updated = buildCheckoutUrl(src);
      if (updated && iframe.src !== updated) {
        iframe.src = updated;
      }
    });
  };

  syncAllLinksAndFrames();

  document.addEventListener(
    'click',
    (event) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (anchor) {
        syncAnchorParams(anchor);
      }
    },
    true
  );

  document.addEventListener(
    'submit',
    (event) => {
      const form = event.target as HTMLFormElement | null;
      if (!form || !window.location.search) return;

      const currentParams = new URLSearchParams(window.location.search);
      const actionAttr = form.getAttribute('action');
      if (actionAttr) {
        form.action = buildCheckoutUrl(actionAttr);
      }

      currentParams.forEach((value, key) => {
        if (!form.elements.namedItem(key)) {
          const input = document.createElement('input');
          input.type = 'hidden';
          input.name = key;
          input.value = value;
          form.appendChild(input);
        }
      });
    },
    true
  );
}

export function navigateToCheckout(
  baseUrl: string,
  value: number,
  planName: string
): void {
  if (!baseUrl || !baseUrl.trim()) return;
  trackInitiateCheckout(value, planName);
  const finalUrl = buildCheckoutUrl(baseUrl);
  window.location.assign(finalUrl);
}
