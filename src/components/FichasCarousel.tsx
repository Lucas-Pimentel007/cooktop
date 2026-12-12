import { CONFIG } from '../config';
import { SmartImage } from './SmartImage';

export function FichasCarousel() {
  const fichaEntries = [
    { key: 'ficha1', url: CONFIG.imagens.ficha1, label: 'Ficha Visual 01' },
    { key: 'ficha2', url: CONFIG.imagens.ficha2, label: 'Ficha Visual 02' },
    { key: 'ficha3', url: CONFIG.imagens.ficha3, label: 'Ficha Visual 03' },
    { key: 'ficha4', url: CONFIG.imagens.ficha4, label: 'Ficha Visual 04' },
    { key: 'ficha5', url: CONFIG.imagens.ficha5, label: 'Ficha Visual 05' },
    { key: 'ficha6', url: CONFIG.imagens.ficha6, label: 'Ficha Visual 06' },
    { key: 'ficha7', url: CONFIG.imagens.ficha7, label: 'Ficha Visual 07' },
    { key: 'ficha8', url: CONFIG.imagens.ficha8, label: 'Ficha Visual 08' },
    { key: 'ficha9', url: CONFIG.imagens.ficha9, label: 'Ficha Visual 09' },
    { key: 'ficha10', url: CONFIG.imagens.ficha10, label: 'Ficha Visual 10' },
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
            <div className="w-[175px] sm:w-[210px] md:w-[235px] aspect-[210/297] rounded-md overflow-hidden shadow-md bg-[#1A3654]/40">
              <SmartImage
                src={ficha.url}
                alt={`Exemplo de ${ficha.label} dos 52 Diagnósticos Visuais de Cooktop de Indução`}
                placeholderLabel={ficha.label}
                priority={true}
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
