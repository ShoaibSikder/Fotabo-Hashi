
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../../../contexts/LanguageContext.jsx';
import { HERO_SLIDES } from '../data/heroSlides.js';

export default function HeroSection() {
  const { t, lang } = useLang();
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadVideo] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const slowConnection = connection?.saveData || ['slow-2g', '2g'].includes(connection?.effectiveType);
    return !reducedMotion && !slowConnection;
  });
  const slide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (HERO_SLIDES.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % HERO_SLIDES.length);
    }, 10000);
    return () => window.clearInterval(intervalId);
  }, []);

  const showSlide = (index) => {
    setActiveIndex((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return <section className="relative isolate min-h-[370px] overflow-hidden bg-[#641717] text-white sm:min-h-[410px] lg:min-h-[440px]">
    <div className="hero-fallback" />
    {slide?.type === 'image' ? (
      <img key={slide.src} className="hero-video animate-[heroFadeIn_700ms_ease]" src={slide.src} alt="" aria-hidden="true" />
    ) : slide?.type === 'video' && loadVideo ? (
      <video key={slide.src} className="hero-video animate-[heroFadeIn_700ms_ease]" src={slide.src} autoPlay muted loop playsInline preload="metadata" aria-label={slide.alt} onError={(event) => { event.currentTarget.style.display = 'none'; }} />
    ) : null}
    <div className="hero-overlay" />
    <div className="page-shell relative z-10 flex min-h-[370px] flex-col justify-between pb-5 pt-5 text-left sm:min-h-[410px] sm:pt-8 md:min-h-[440px] md:pb-10 md:pt-20 lg:min-h-[480px] lg:pb-12">
      <div className="w-full max-w-3xl">
        <h1 className="max-w-[16ch] text-balance font-heading text-[clamp(1.8rem,8vw,2.4rem)] font-extrabold leading-[1.08] tracking-tight text-slate-950 md:max-w-3xl md:text-wrap md:text-[clamp(2.6rem,6.8vw,5.5rem)] md:leading-[1.02] md:tracking-[-.065em]">{lang === 'bn' ? 'বাংলাদেশে রক্তদাতা খুঁজুন' : 'Find blood donors in Bangladesh'}</h1>
        <p className="mt-2 max-w-sm text-[15px] leading-6 text-slate-800 md:hidden">{t('heroMobile')}</p>
        <p className="mt-4 hidden max-w-xl text-lg leading-7 text-slate-800 md:block">{lang === 'bn' ? 'ফটাব হাসির মাধ্যমে স্বেচ্ছায় রক্তদাতা খুঁজুন এবং জরুরি রক্তের অনুরোধ জানান।' : 'Find volunteer blood donors and share urgent blood requests with the Fotabo Hashi community.'}</p>
        <p className="mt-2 hidden max-w-xl text-sm leading-6 text-slate-700 md:block">{t('heroBody')}</p>
      </div>
      <div className="mt-3 flex w-full max-w-sm flex-row justify-start gap-2.5 md:mt-5 md:max-w-3xl md:gap-3">
        <Link to="/donors" className="neu-btn neu-red min-w-0 flex-1 !rounded-full !px-2.5 !text-xs !shadow-[0_5px_16px_rgba(0,0,0,0.22)] hover:!shadow-[0_6px_18px_rgba(0,0,0,0.26)] md:!min-h-14 md:!px-7 md:!text-sm">{t('findDonor')}<ArrowRight className="shrink-0" size={16} /></Link>
        <a href="#about" className="inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full border border-white/60 px-2.5 text-xs font-bold text-white transition-colors hover:bg-white/10 md:min-h-14 md:gap-2 md:px-7 md:text-sm">{t('learnMore')}<ArrowDown className="shrink-0" size={16} /></a>
      </div>
    </div>
    {HERO_SLIDES.length > 1 && <div className="absolute bottom-4 right-5 z-20 flex items-center gap-2 sm:bottom-6 sm:right-8">
      <button type="button" onClick={() => showSlide(activeIndex - 1)} aria-label={t('previousHeroSlide')} className="grid h-9 w-9 place-items-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur transition-colors hover:bg-black/40"><ChevronLeft size={18} /></button>
      <div className="flex items-center gap-1.5" role="group" aria-label={t('chooseHeroSlide')}>
        {HERO_SLIDES.map((item, index) => <button key={item.src} type="button" onClick={() => showSlide(index)} aria-label={t('heroSlideNumber', { number: index + 1 })} aria-current={index === activeIndex ? 'true' : undefined} className={`h-2 rounded-full transition-all ${index === activeIndex ? 'w-6 bg-white' : 'w-2 bg-white/60 hover:bg-white'}`} />)}
      </div>
      <button type="button" onClick={() => showSlide(activeIndex + 1)} aria-label={t('nextHeroSlide')} className="grid h-9 w-9 place-items-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur transition-colors hover:bg-black/40"><ChevronRight size={18} /></button>
    </div>}
  </section>;
}
