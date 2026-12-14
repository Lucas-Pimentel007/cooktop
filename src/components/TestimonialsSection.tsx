import { Star } from 'lucide-react';
import { SECTION_09_TESTIMONIALS } from '../data/salesContent';
import { SmartImage } from './SmartImage';

export function TestimonialsSection() {
  return (
    <section className="bg-[#1A3654] py-14 sm:py-16 md:py-20 px-4">
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto max-w-3xl text-center mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance]">
            O QUE OS TÉCNICOS ESTÃO DIZENDO SOBRE O MATERIAL
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#CBD5E1]">
            Veja a experiência de profissionais que utilizam o material em sua rotina de assistência técnica.
          </p>
        </div>

        {/* Depoimentos empilhados um abaixo do outro */}
        <div className="mx-auto max-w-2xl flex flex-col gap-5 sm:gap-6">
          {SECTION_09_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-7 text-[#10243D] shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#B5ED3D] bg-[#E5EBF2]">
                    <SmartImage
                      src={item.image}
                      width={168}
                      height={168}
                      alt={`Foto de ${item.namePlaceholder}`}
                      className="h-full w-full object-cover object-top"
                      fallbackClassName="h-full w-full rounded-full"
                    />
                  </div>
                  <div>
                    <div
                      role="img"
                      className="flex items-center gap-0.5 text-amber-400"
                      aria-label="Avaliação de 5 estrelas"
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#596274]">
                      {item.topic}
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[#10243D]">
                  {item.quote}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200">
                <p className="text-sm font-bold text-[#10243D]">
                  {item.namePlaceholder}
                </p>
                <p className="text-xs font-medium text-[#596274] mt-0.5">
                  {item.locationPlaceholder}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
