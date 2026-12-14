import { CONFIG } from '../config';
import { SmartImage } from './SmartImage';

export function FichasCarousel() {
  const fichaEntries = [
    {
      key: 'ficha1',
      url: CONFIG.imagens.ficha1,
      srcSet: '/images/ficha-1-320.webp 280w, /images/ficha-1.webp 390w',
      label: 'Ficha Visual 01',
    },
    {
      key: 'ficha2',
      url: CONFIG.imagens.ficha2,
      srcSet: '/images/ficha-2-320.webp 280w, /images/ficha-2.webp 390w',
      label: 'Ficha Visual 02',
    },
    {
      key: 'ficha3',
      url: CONFIG.imagens.ficha3,
      srcSet: '/images/ficha-3-320.webp 280w, /images/ficha-3.webp 390w',
      label: 'Ficha Visual 03',
    },
    {
      key: 'ficha4',
      url: CONFIG.imagens.ficha4,
      srcSet: '/images/ficha-4-320.webp 280w, /images/ficha-4.webp 390w',
      label: 'Ficha Visual 04',
    },
    {
      key: 'ficha5',
      url: CONFIG.imagens.ficha5,
      srcSet: '/images/ficha-5-320.webp 280w, /images/ficha-5.webp 390w',
      label: 'Ficha Visual 05',
    },
    {
      key: 'ficha6',
      url: CONFIG.imagens.ficha6,
      srcSet: '/images/ficha-6-320.webp 280w, /images/ficha-6.webp 390w',
      label: 'Ficha Visual 06',
    },
    { key: 'ficha7', url: CONFIG.imagens.ficha7, srcSet: '', label: 'Ficha Visual 07' },
    { key: 'ficha8', url: CONFIG.imagens.ficha8, srcSet: '', label: 'Ficha Visual 08' },
    { key: 'ficha9', url: CONFIG.imagens.ficha9, srcSet: '', label: 'Ficha Visual 09' },
    { key: 'ficha10', url: CONFIG.imagens.ficha10, srcSet: '', label: 'Ficha Visual 10' },
  ].filter((item) => item.url.trim() !== '');

  // Duplica a sequência exatamente uma vez para loop infinito contínuo sem saltos
  const duplicated = [...fichaEntries, ...fichaEntries];

  return (
    <div
      className="w-full overflow-hidden py-2"
      aria-label="Demonstração das fichas visuais de diagnóstico"
    >
      <div className="fichas-carousel-track">
        {duplicated.map((ficha, index) => (
          <div
            key={`${ficha.key}-${index}`}
            className="shrink-0 pr-3 sm:pr-4"
            aria-hidden={index >= fichaEntries.length}
          >
            <div className="w-[175px] sm:w-[210px] md:w-[235px] aspect-[390/551] rounded-md overflow-hidden shadow-md bg-[#1A3654]/40">
              <SmartImage
                src={ficha.url}
                srcSet={ficha.srcSet || undefined}
                sizes="(max-width: 640px) 175px, (max-width: 768px) 210px, 235px"
                width={390}
                height={551}
                alt={`Exemplo de ${ficha.label} dos 52 Diagnósticos Visuais de Cooktop de Indução`}
                placeholderLabel={ficha.label}
                priority={index === 0}
                className="h-full w-full object-contain"
                fallbackClassName="h-full w-full"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
