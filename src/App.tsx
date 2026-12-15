import { useEffect, useState } from 'react';
import { Check, Mail, ShieldCheck, Star, X } from 'lucide-react';
import { CONFIG } from './config';
import { CtaButton, scrollToPlans } from './components/CtaButton';
import { FaqSection } from './components/FaqSection';
import { FichasCarousel } from './components/FichasCarousel';
import { SmartImage } from './components/SmartImage';
import { SpecialOfferPopup } from './components/SpecialOfferPopup';
import { TestimonialsSection } from './components/TestimonialsSection';
import {
  BASIC_PLAN_FEATURES,
  COMPLETE_PLAN_FEATURES,
  SECTION_04_FEATURES,
  SECTION_06_AUDIENCE_CARDS,
  SECTION_07_CONTENT_LIST,
  SECTION_08_BONUSES,
  SECTION_12_STEPS,
} from './data/salesContent';
import {
  buildCheckoutUrl,
  initMetaPixel,
  installUrlParamPropagator,
  trackInitiateCheckout,
} from './utils/tracking';


export default function App() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    initMetaPixel();
    installUrlParamPropagator();
  }, []);

  const extraAvatars = [
    CONFIG.imagens.avatar2,
    CONFIG.imagens.avatar3,
    CONFIG.imagens.avatar4,
  ].filter((src) => src.trim() !== '');

  const hasCompleteCheckout = CONFIG.checkout.completo.trim() !== '';
  const completeCheckoutHref = buildCheckoutUrl(CONFIG.checkout.completo);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#1A3654] text-white">
      {/* SEÇÃO 01 — FAIXA SUPERIOR */}
      <div className="w-full bg-[#D91E21] px-4 py-2.5 text-center">
        <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white">
          ⚡ PARE DE TROCAR PEÇAS NO CHUTE!
        </p>
      </div>

      {/* SEÇÃO 02 — HERO PRINCIPAL */}
      <header className="bg-[#1A3654] pt-8 pb-14 sm:pt-12 sm:pb-16 md:py-16 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mx-auto max-w-3xl text-3xl sm:text-4xl md:text-5xl font-black uppercase leading-[1.12] tracking-tight text-white [text-wrap:balance]">
            52 DIAGNÓSTICOS VISUAIS DE COOKTOP DE INDUÇÃO
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-base sm:text-xl md:text-2xl font-extrabold uppercase leading-snug text-[#B5ED3D] [text-wrap:balance]">
            IDENTIFIQUE A FALHA, FAÇA O TESTE CERTO E SAIBA SE DEVE CONSERTAR, TROCAR A PEÇA OU CONDENAR!
          </p>

          {/* Mockup Principal Hero */}
          <div className="mx-auto mt-7 mb-7 flex justify-center">
            <SmartImage
              src={CONFIG.imagens.mockupHero}
              srcSet="/images/mockup-hero-480.webp 420w, /images/mockup-hero.webp 665w"
              sizes="(max-width: 640px) 92vw, 665px"
              width={665}
              height={665}
              alt="Mockup completo dos 52 Diagnósticos Visuais de Cooktop de Indução e 5 bônus"
              placeholderLabel="Mockup Principal do Produto"
              isLcp={true}
              className="mx-auto max-h-[380px] sm:max-h-[460px] w-full max-w-[665px] aspect-square object-contain"
              fallbackClassName="h-64 sm:h-80 w-full max-w-[540px]"
            />
          </div>

          {/* Texto de apresentação */}
          <div className="mx-auto max-w-2xl space-y-3 text-sm sm:text-base md:text-[17px] leading-relaxed text-[#CBD5E1]">
            <p>
              Tenha em mãos 52 fichas visuais de diagnóstico de cooktops de indução, organizadas por sintomas e códigos de erro, com testes rápidos, causas prováveis, decisões de reparo e faixas de orçamento.
            </p>
            <p>
              Abra pelo celular durante o atendimento, encontre a falha que precisa investigar e consulte os testes indicados antes de trocar qualquer componente.
            </p>
            <p className="font-semibold text-white">
              Mais organização, praticidade e segurança para sua rotina na assistência técnica.
            </p>
          </div>

          {/* Selos pequenos */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B8733]/25 border border-[#B5ED3D]/50 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#B5ED3D]">
              <Check className="h-3.5 w-3.5 text-[#B5ED3D] stroke-[3]" aria-hidden="true" />
              Acesso imediato
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B8733]/25 border border-[#B5ED3D]/50 px-4 py-1.5 text-xs sm:text-sm font-bold text-[#B5ED3D]">
              <Check className="h-3.5 w-3.5 text-[#B5ED3D] stroke-[3]" aria-hidden="true" />
              100% digital
            </span>
          </div>

          {/* Linha de entrega */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-[#CBD5E1]">
            <Mail className="h-4 w-4 text-white" aria-hidden="true" />
            <span>
              Receba o material diretamente no seu e-mail após a confirmação do pagamento.
            </span>
          </div>

          {/* Botão CTA Hero */}
          <div className="mt-7 flex justify-center">
            <CtaButton onClick={scrollToPlans} className="w-full sm:w-auto px-8">
              QUERO ACESSAR MEUS DIAGNÓSTICOS →
            </CtaButton>
          </div>

          {/* Identificação do público */}
          <div className="mt-8 flex flex-col items-center">
            <div className="flex items-center justify-center">
              {extraAvatars.length > 0 ? (
                <div className="flex items-center -space-x-2">
                  {[CONFIG.imagens.avatar1, ...extraAvatars].map((src, idx) => (
                    <div
                      key={idx}
                      className="h-8 w-8 overflow-hidden rounded-full border-2 border-[#1A3654] bg-[#10243D]"
                    >
                      <SmartImage
                        src={src}
                        width={64}
                        height={64}
                        alt="Representação ilustrativa de técnicos de linha branca"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <SmartImage
                  src={CONFIG.imagens.avatar1}
                  width={280}
                  height={94}
                  alt="Representação ilustrativa de técnicos de linha branca"
                  placeholderLabel="Avatares"
                  className="h-7 sm:h-8 w-auto max-w-[140px] object-contain"
                  fallbackClassName="h-8 w-28"
                />
              )}
            </div>

            <p className="mt-3 text-xs sm:text-sm font-extrabold uppercase tracking-wide text-[#B5ED3D]">
              PARA TÉCNICOS DE LINHA BRANCA E ASSISTÊNCIAS TÉCNICAS
            </p>
            <p className="mt-1 max-w-xl text-xs sm:text-sm text-[#CBD5E1]">
              Que desejam diagnosticar cooktops de indução com mais organização, praticidade e confiança técnica.
            </p>
          </div>
        </div>
      </header>

      <main>
      {/* SEÇÃO 03 — DEMONSTRAÇÃO VISUAL DOS ENTREGÁVEIS */}
      <section className="bg-[#10243D] py-14 sm:py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center mb-8 sm:mb-10">
          <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold uppercase leading-tight tracking-tight text-white [text-wrap:balance]">
            VEJA COMO IDENTIFICAR FALHAS EM COOKTOPS DE INDUÇÃO COM DIAGNÓSTICOS VISUAIS E TESTES PASSO A PASSO
          </h2>
        </div>

        <FichasCarousel />
      </section>

      {/* SEÇÃO 04 — O QUE VOCÊ ENCONTRA NO MATERIAL */}
      <section className="bg-[#1A3654] py-14 sm:py-16 md:py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <h2 className="mx-auto max-w-4xl text-center text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase leading-tight tracking-tight text-white mb-10 sm:mb-12 [text-wrap:balance]">
            O QUE VOCÊ ENCONTRA NOS 52 DIAGNÓSTICOS VISUAIS DE COOKTOP DE INDUÇÃO
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[400px] overflow-hidden rounded-2xl shadow-[0_14px_34px_rgba(0,0,0,0.28)]">
                <SmartImage
                  src={CONFIG.imagens.tecnicoComMaterial}
                  srcSet="/images/tecnico-material-400.webp 400w, /images/tecnico-material.webp 720w"
                  sizes="(max-width: 640px) 92vw, 400px"
                  width={720}
                  height={900}
                  alt="Técnico de linha branca segurando o material impresso em bancada de assistência técnica"
                  placeholderLabel="Foto do Técnico com o Material"
                  className="w-full h-auto aspect-[4/5] object-cover"
                  fallbackClassName="w-full aspect-[4/5]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6 sm:space-y-7">
              {SECTION_04_FEATURES.map((feature) => (
                <div key={feature.title}>
                  <h3 className="text-lg sm:text-xl font-bold text-[#B5ED3D] leading-snug">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 05 — ORGANIZAÇÃO E TRANSFORMAÇÃO */}
      <section className="bg-[#F7F7F7] py-14 sm:py-16 md:py-20 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase leading-tight tracking-tight text-[#10243D] [text-wrap:balance]">
            PARE DE PERDER TEMPO TENTANDO ADIVINHAR O DEFEITO DO COOKTOP
          </h2>

          <div className="mt-6 space-y-4 text-sm sm:text-base md:text-[17px] leading-relaxed text-[#596274]">
            <p className="text-[#10243D] font-bold">
              Já perdeu tempo procurando soluções para um cooktop de indução que não liga, não reconhece a panela ou apresenta códigos de erro?
            </p>
            <p>
              Um diagnóstico errado pode atrasar o atendimento, gerar trocas desnecessárias de peças e comprometer seu lucro.
            </p>
            <p>
              Com os <strong className="text-[#10243D]">52 Diagnósticos Visuais de Cooktop de Indução</strong>, você consulta sintomas, testes passo a passo e causas prováveis em um único material.
            </p>
            <p>
              Tenha mais segurança para decidir entre consertar, trocar a peça ou condenar o aparelho, sem precisar adivinhar o defeito.
            </p>
          </div>

          <div className="mt-8 flex justify-center">
            <CtaButton onClick={scrollToPlans} className="w-full sm:w-auto px-8">
              QUERO GARANTIR MEU ACESSO →
            </CtaButton>
          </div>
        </div>
      </section>

      {/* SEÇÃO 06 — PARA QUEM É O MATERIAL */}
      <section className="bg-[#1A3654] py-14 sm:py-16 md:py-20 px-4">
        <div className="mx-auto max-w-5xl">
          <h2 className="mx-auto max-w-3xl text-center text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase leading-tight tracking-tight text-white mb-10 sm:mb-12 [text-wrap:balance]">
            ESTE MATERIAL FOI DESENVOLVIDO PARA QUEM DESEJA
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {SECTION_06_AUDIENCE_CARDS.map((cardText, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 rounded-2xl border-2 border-[#B5ED3D] bg-[#10243D]/70 p-6 sm:p-7 shadow-[0_8px_24px_rgba(0,0,0,0.16)]"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#B5ED3D]/15 text-[#B5ED3D] font-bold">
                  <Check className="h-5 w-5 stroke-[3]" aria-hidden="true" />
                </span>
                <p className="text-sm sm:text-base font-medium leading-relaxed text-white">
                  {cardText}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 07 — TUDO O QUE VOCÊ VAI RECEBER */}
      <section className="bg-[#10243D] py-14 sm:py-16 md:py-20 px-4">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white mb-8 sm:mb-10">
            TUDO O QUE VOCÊ VAI RECEBER
          </h2>

          <div className="rounded-2xl bg-white p-6 sm:p-8 md:p-10 text-[#10243D] shadow-[0_14px_38px_rgba(0,0,0,0.26)]">
            <div className="text-center">
              <span className="inline-block rounded-md bg-[#D91E21] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                ACESSO IMEDIATO
              </span>

              <h3 className="mt-3 text-xl sm:text-2xl font-extrabold text-[#10243D]">
                Acesso imediato ao material completo
              </h3>

              <div className="my-6 flex justify-center">
                <SmartImage
                  src={CONFIG.imagens.mockupSemBonus}
                  srcSet="/images/mockup-sem-bonus-380.webp 340w, /images/mockup-sem-bonus.webp 540w"
                  sizes="(max-width: 640px) 260px, 320px"
                  width={540}
                  height={540}
                  alt="Mockup do material principal 52 Diagnósticos Visuais de Cooktop de Indução"
                  placeholderLabel="Mockup do Produto Principal"
                  className="h-60 sm:h-72 w-auto object-contain"
                  fallbackClassName="h-52 w-64"
                />
              </div>

              <p className="text-lg sm:text-xl font-extrabold text-[#10243D]">
                52 Diagnósticos Visuais de Cooktop de Indução
              </p>
            </div>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm sm:text-[15px]">
              {SECTION_07_CONTENT_LIST.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1B8733] stroke-[3]"
                    aria-hidden="true"
                  />
                  <span className="text-[#10243D] font-medium leading-snug">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-7 pt-5 border-t border-slate-200 text-center text-base sm:text-lg font-black uppercase tracking-wide text-[#10243D]">
              IDENTIFIQUE, TESTE E DECIDA.
            </p>
          </div>

          <div className="mt-8 text-center">
            <CtaButton onClick={scrollToPlans} className="w-full sm:w-auto px-8">
              QUERO RECEBER MEUS 52 DIAGNÓSTICOS →
            </CtaButton>

            <p className="mt-4 text-xs sm:text-sm text-[#CBD5E1]">
              Você recebe o acesso após a confirmação do pagamento, diretamente no seu e-mail.
            </p>

            <p className="mt-6 text-base sm:text-xl font-bold text-white">
              E não para por aí... no Plano Completo você também recebe{' '}
              <span className="text-[#B5ED3D]">5 bônus especiais</span>.
            </p>
          </div>
        </div>
      </section>

      {/* SEÇÃO 08 — BÔNUS EXCLUSIVOS */}
      <section className="bg-[#1A3654] py-14 sm:py-16 md:py-20 px-4">
        <div className="mx-auto max-w-5xl">
          <h2 className="mx-auto max-w-3xl text-center text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase leading-tight tracking-tight text-white mb-10 sm:mb-12 [text-wrap:balance]">
            BÔNUS DISPONÍVEIS SOMENTE NO PLANO COMPLETO
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {SECTION_08_BONUSES.map((bonus, index) => {
              const isFifth = index === 4;
              return (
                <article
                  key={bonus.number}
                  className={`flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-8 text-center text-[#10243D] shadow-[0_12px_30px_rgba(0,0,0,0.2)] ${
                    isFifth
                      ? 'md:col-span-2 md:w-[calc(50%-0.75rem)] md:mx-auto'
                      : ''
                  }`}
                >
                  <div>
                    <p className="text-sm sm:text-base font-black uppercase tracking-wider text-[#D91E21]">
                      BÔNUS #{bonus.number}
                    </p>

                    <div className="my-5 flex justify-center">
                      <div className="w-full max-w-[290px] sm:max-w-[320px] aspect-square overflow-hidden rounded-2xl shadow-sm">
                        <SmartImage
                          src={bonus.image}
                          srcSet={`/images/bonus-${bonus.number}-360.webp 360w, /images/bonus-${bonus.number}.webp 640w`}
                          sizes="(max-width: 640px) 290px, 320px"
                          width={640}
                          height={640}
                          alt={`Capa do Bônus ${bonus.number}: ${bonus.title}`}
                          placeholderLabel={`Bônus #${bonus.number}`}
                          className="h-full w-full object-cover rounded-2xl"
                          fallbackClassName="h-full w-full rounded-2xl"
                        />
                      </div>
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-[#10243D] leading-snug">
                      {bonus.title}
                    </h3>

                    <div className="mt-2.5 space-y-2 text-sm sm:text-[15px] leading-relaxed text-[#596274]">
                      {bonus.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <p className="text-sm sm:text-base font-extrabold text-[#10243D]">
                      Valor: {bonus.value} - <span className="text-[#1B8733]">GRÁTIS</span>
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#596274]">
                      Bônus incluso apenas no plano completo
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEÇÃO 09 — DEPOIMENTOS */}
      <TestimonialsSection />

      {/* SEÇÃO 10 — PLANOS E OFERTAS */}
      <section id="planos" className="bg-[#10243D] py-14 sm:py-16 md:py-20 px-4">
        <div className="mx-auto max-w-5xl">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#B5ED3D]">
              ESCOLHA O MATERIAL IDEAL PARA SUA ROTINA TÉCNICA
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-black uppercase leading-tight tracking-tight text-white [text-wrap:balance]">
              ESCOLHA COMO VOCÊ QUER RECEBER SEUS DIAGNÓSTICOS!
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#CBD5E1]">
              Receba o acesso diretamente no seu e-mail.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-start">
            {/* CARD 01 — PLANO BÁSICO */}
            <div className="rounded-2xl bg-white p-6 sm:p-8 text-[#10243D] shadow-[0_12px_32px_rgba(0,0,0,0.22)]">
              <div className="text-center">
                <h3 className="text-2xl font-extrabold text-[#10243D]">
                  Plano Básico
                </h3>

                <div className="my-5 flex justify-center">
                  <SmartImage
                    src={CONFIG.imagens.mockupPlanoBasico}
                    srcSet="/images/mockup-sem-bonus-380.webp 340w, /images/mockup-sem-bonus.webp 540w"
                    sizes="(max-width: 640px) 192px, 224px"
                    width={540}
                    height={540}
                    alt="Mockup do Plano Básico — 52 Diagnósticos Visuais de Cooktop de Indução"
                    placeholderLabel="Mockup Plano Básico"
                    className="h-44 sm:h-48 w-auto object-contain"
                    fallbackClassName="h-44 w-56"
                  />
                </div>

                <p className="text-base sm:text-lg font-bold text-[#10243D]">
                  52 Diagnósticos Visuais de Cooktop de Indução
                </p>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm sm:text-[15px]">
                {BASIC_PLAN_FEATURES.map((item) => (
                  <li key={item.text} className="flex items-start gap-2.5">
                    {item.included ? (
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1B8733] stroke-[3]"
                        aria-hidden="true"
                      />
                    ) : (
                      <X
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#D91E21] stroke-[3]"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={
                        item.included
                          ? 'text-[#10243D] font-medium'
                          : 'text-[#596274] font-medium'
                      }
                    >
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-6 border-t border-slate-200 text-center">
                <p className="text-xs sm:text-sm font-bold uppercase tracking-wide text-[#596274]">
                  Pagamento único
                </p>
                <p className="mt-2 text-base sm:text-lg font-semibold text-[#596274] line-through tabular-nums">
                  R$ 27,90
                </p>
                <p className="mt-0.5 text-4xl sm:text-5xl font-black text-[#1B8733] tabular-nums leading-none">
                  R$ 17,90
                </p>
                <p className="mt-2 text-xs sm:text-sm font-medium text-[#596274]">
                  Sem mensalidades.
                </p>

                <button
                  type="button"
                  onClick={() => setIsPopupOpen(true)}
                  className="mt-6 w-full rounded-xl bg-[#1B8733] px-5 py-4 text-sm sm:text-base font-bold uppercase tracking-wide text-white shadow-[0_8px_22px_rgba(27,135,51,0.35)] transition-all duration-150 hover:bg-[#16722B] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B5ED3D] cursor-pointer min-h-[52px]"
                >
                  QUERO O PLANO BÁSICO
                </button>
              </div>
            </div>

            {/* CARD 02 — PLANO COMPLETO */}
            <div className="overflow-hidden rounded-2xl border-[3px] border-[#B5ED3D] bg-white text-[#10243D] shadow-[0_16px_44px_rgba(181,237,61,0.2)]">
              {/* Banner superior do Plano Completo */}
              <div className="w-full bg-[#1A3654]">
                <SmartImage
                  src={CONFIG.imagens.bannerPlanoCompleto}
                  srcSet="/images/banner-plano-completo-400.webp 400w, /images/banner-plano-completo.webp 600w"
                  sizes="(max-width: 640px) 92vw, 480px"
                  width={600}
                  height={180}
                  alt="Leve o material completo e receba todos os 5 bônus"
                  fallbackText="LEVE O MATERIAL COMPLETO E RECEBA TODOS OS 5 BÔNUS!"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="text-center">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#D91E21] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wide text-white">
                    <Star className="h-3.5 w-3.5 fill-white text-white" aria-hidden="true" />
                    Melhor opção
                  </span>

                  <h3 className="mt-3 text-2xl sm:text-3xl font-black text-[#10243D]">
                    Plano Completo
                  </h3>

                  <p className="mt-1 inline-flex items-center justify-center gap-1.5 text-sm sm:text-base font-bold text-[#1B8733]">
                    <Check className="h-4 w-4 stroke-[3]" aria-hidden="true" />
                    Todos os bônus inclusos
                  </p>

                  <div className="my-5 flex justify-center">
                    <SmartImage
                      src={CONFIG.imagens.mockupPlanoCompleto}
                      srcSet="/images/mockup-hero-480.webp 420w, /images/mockup-hero.webp 665w"
                      sizes="(max-width: 640px) 192px, 224px"
                      width={665}
                      height={665}
                      alt="Mockup do Plano Completo com as 52 fichas e os 5 bônus exclusivos"
                      placeholderLabel="Mockup Plano Completo"
                      className="h-48 sm:h-56 w-auto object-contain"
                      fallbackClassName="h-48 w-64"
                    />
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm sm:text-[15px]">
                  {COMPLETE_PLAN_FEATURES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1B8733] stroke-[3]"
                        aria-hidden="true"
                      />
                      <span className="text-[#10243D] font-semibold leading-snug">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-6 border-t border-slate-200 text-center">
                  <p className="text-xs sm:text-sm font-bold text-[#10243D]">
                    Clique no botão abaixo e tenha o material completo em mãos ↓
                  </p>

                  <p className="mt-3 text-base sm:text-lg font-semibold text-[#596274] line-through tabular-nums">
                    R$ 59,90
                  </p>
                  <p className="mt-0.5 text-4xl sm:text-5xl font-black text-[#1B8733] tabular-nums leading-none">
                    R$ 27,90
                  </p>
                  <p className="mt-2 text-xs sm:text-sm font-semibold text-[#596274]">
                    ou 3x de R$10,08 no cartão
                  </p>

                  {hasCompleteCheckout ? (
                    <a
                      href={completeCheckoutHref}
                      onClick={() =>
                        trackInitiateCheckout(27.9, 'Plano Completo')
                      }
                      className="mt-6 flex w-full items-center justify-center rounded-xl bg-[#1B8733] px-5 py-4 text-sm sm:text-base font-bold uppercase tracking-wide text-white shadow-[0_8px_24px_rgba(27,135,51,0.4)] transition-all duration-150 hover:bg-[#16722B] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B5ED3D] cursor-pointer min-h-[54px] no-underline"
                    >
                      QUERO APROVEITAR
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="mt-6 w-full rounded-xl bg-[#1B8733]/60 px-5 py-4 text-sm sm:text-base font-bold uppercase tracking-wide text-white cursor-not-allowed min-h-[54px]"
                    >
                      QUERO APROVEITAR
                    </button>
                  )}

                  {!hasCompleteCheckout && (
                    <p className="mt-2 text-xs text-[#D91E21]">
                      Link de checkout precisa ser inserido em CONFIG.checkout.completo.
                    </p>
                  )}

                  <p className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#596274]">
                    <ShieldCheck className="h-4 w-4 text-[#1B8733]" aria-hidden="true" />
                    Compra segura e garantia de {CONFIG.garantiaDias} dias, conforme as condições da oferta.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 11 — GARANTIA */}
      <section className="bg-[#1A3654] py-14 sm:py-16 md:py-20 px-4">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center mb-5">
            <SmartImage
              src={CONFIG.imagens.seloGarantia}
              width={200}
              height={196}
              alt={`Selo de Garantia de ${CONFIG.garantiaDias} dias`}
              placeholderLabel={`Selo Garantia ${CONFIG.garantiaDias} Dias`}
              className="h-32 sm:h-40 w-auto object-contain"
              fallbackClassName="h-32 w-32 rounded-full"
            />
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white">
            GARANTIA DE {CONFIG.garantiaDias} DIAS
          </h2>

          <p className="mt-2 text-base sm:text-xl font-bold text-[#B5ED3D]">
            Seu investimento protegido
          </p>

          <div className="mt-5 space-y-3 text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
            <p>
              Você terá {CONFIG.garantiaDias} dias para acessar e avaliar o material.
            </p>
            <p>
              Caso perceba que os 52 Diagnósticos Visuais de Cooktop de Indução não atendem às suas expectativas, poderá solicitar o reembolso dentro do prazo informado, conforme as condições da oferta.
            </p>
            <p className="font-semibold text-white">
              Sem complicação e sem burocracia desnecessária.
            </p>
          </div>
        </div>
      </section>

      {/* SEÇÃO 12 — COMO FUNCIONA O ACESSO */}
      <section className="bg-[#F7F7F7] py-14 sm:py-16 md:py-20 px-4">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-[#10243D]">
              COMO FUNCIONA O ACESSO:
            </h2>
            <p className="mt-1 text-base sm:text-lg font-bold uppercase text-[#1A3654]">
              (PASSO A PASSO)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SECTION_12_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col items-center rounded-2xl bg-[#E5EBF2] p-6 sm:p-7 text-center text-[#10243D]"
              >
                <div className="mb-4 flex h-24 sm:h-28 w-full items-center justify-center">
                  <SmartImage
                    src={item.image}
                    width={256}
                    height={256}
                    alt={`Ilustração do ${item.step}`}
                    placeholderLabel={item.step}
                    className="h-24 sm:h-28 w-auto object-contain"
                    fallbackClassName="h-24 w-24"
                  />
                </div>

                <h3 className="text-lg sm:text-xl font-extrabold text-[#10243D]">
                  {item.step}
                </h3>

                <div className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[#10243D]">
                  {item.description.map((line, lineIdx) => (
                    <p
                      key={lineIdx}
                      className={lineIdx > 0 ? 'text-xs sm:text-sm text-[#596274] font-medium' : 'font-medium'}
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-9 flex justify-center">
            <CtaButton onClick={scrollToPlans} className="w-full sm:w-auto px-8">
              QUERO ACESSAR AGORA
            </CtaButton>
          </div>
        </div>
      </section>

      {/* SEÇÃO 13 — PERGUNTAS FREQUENTES */}
      <section className="bg-[#1A3654] pt-14 pb-12 sm:pt-16 sm:pb-14 md:pt-20 md:pb-16 px-4">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-8 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white">
              PERGUNTAS FREQUENTES
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#CBD5E1]">
              Tire suas dúvidas antes de garantir o seu material.
            </p>
          </div>

          <FaqSection />

          <div className="mt-10 flex justify-center">
            <CtaButton onClick={scrollToPlans} className="w-full sm:w-auto px-8">
              SIM, QUERO MEUS 52 DIAGNÓSTICOS AGORA! →
            </CtaButton>
          </div>
        </div>
      </section>
      </main>

      {/* Aviso técnico discreto e rodapé informativo */}
      <footer className="bg-[#1A3654] pb-12 px-4">
        <div className="mx-auto max-w-4xl pt-6 border-t border-white/15 text-center space-y-2">
          <p className="mx-auto max-w-2xl text-xs leading-relaxed text-[#CBD5E1]/85">
            Aviso técnico: conteúdo digital de consulta voltado para profissionais qualificados. Não substitui o manual do fabricante, formação profissional ou procedimentos de segurança elétrica.
          </p>
          <p className="text-[11px] text-[#CBD5E1]/75">
            © {new Date().getFullYear()} 52 Diagnósticos Visuais de Cooktop de Indução. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* POPUP DE OFERTA ESPECIAL — R$ 22,90 */}
      <SpecialOfferPopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </div>
  );
}
