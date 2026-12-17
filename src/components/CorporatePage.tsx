import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  X,
  ZoomIn,
} from 'lucide-react';

import {
  CORPORATE_DOCUMENTS,
  CORPORATE_DRIVE_FOLDER_URL,
  HONOR_600_ADS,
  HM8L_CAROUSEL_POSTS,
  HM8L_CAROUSEL_STORIES,
  HM8L_STATIC_SETS,
  MOTION_PRODUCT_ADS,
  ALL_STATIC_PRODUCT_ADS,
  type CorporateDocument,
  type ProductAdAsset,
  type MotionAdAsset,
  type AdFormat,
} from '../corporateData';
import { TRANSLATIONS, type Language } from '../i18n';
import { SmartImage } from './SmartImage';
import { ImageLightbox } from './ImageLightbox';

interface CorporatePageProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onBackHome: () => void;
}

type CorporateSectionTab = 'all' | 'docs' | 'ads';
type AdFilterMode = 'all' | AdFormat | 'motion';

function UncroppedAdCard({
  ad,
  language,
  onClick,
  expandLabel,
}: {
  ad: ProductAdAsset;
  language: Language;
  onClick: () => void;
  expandLabel: string;
  key?: React.Key;
}) {
  return (
    <article
      onClick={onClick}
      className="group cursor-pointer flex flex-col"
    >
      {/* Neutral editorial mat preserving 100% uncropped aspect ratio */}
      <div className="relative aspect-[4/3] rounded-lg bg-[#efefe9] border border-black/[0.06] p-4 sm:p-5 flex items-center justify-center overflow-hidden">
        <img
          src={ad.src}
          alt={ad.title[language]}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="max-w-full max-h-full w-auto h-auto object-contain rounded-[3px] shadow-sm group-hover:scale-[1.03] transition-transform duration-500 ease-out"
        />
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#0e0e0e]/85 text-[#f8f8f7] px-2.5 py-1 rounded-full text-[11px] font-mono inline-flex items-center gap-1 pointer-events-none">
          <ZoomIn size={11} />
          <span>{expandLabel}</span>
        </div>
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-3">
        <div className="min-w-0">
          <h4 className="font-display text-sm font-medium text-[#0e0e0e] group-hover:text-neutral-600 transition-colors truncate">
            {ad.formatLabel[language]}
          </h4>
          <p className="text-xs text-neutral-500 truncate mt-0.5">
            {ad.campaign} · {ad.series[language]}
          </p>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-neutral-400 shrink-0">
          {ad.dimensions}
        </span>
      </div>
    </article>
  );
}

export function CorporatePage({
  language,
  onLanguageChange,
  onBackHome,
}: CorporatePageProps) {
  const t = TRANSLATIONS[language].corporate;
  const unavailableText = TRANSLATIONS[language].smartImage.unavailable;

  const [sectionTab, setSectionTab] = useState<CorporateSectionTab>('all');
  const [adFilter, setAdFilter] = useState<AdFilterMode>('all');
  const [carouselFormat, setCarouselFormat] = useState<'post' | 'story'>('post');

  const [selectedDoc, setSelectedDoc] = useState<CorporateDocument | null>(null);
  const [selectedMotion, setSelectedMotion] = useState<MotionAdAsset | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    images: string[];
    index: number;
    title: string;
  } | null>(null);

  const docModalScrollRef = useRef<HTMLDivElement>(null);

  // Lock background scroll when any modal is open
  useEffect(() => {
    if (selectedDoc || selectedMotion || lightboxState) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedDoc, selectedMotion, lightboxState]);

  useEffect(() => {
    if (docModalScrollRef.current) {
      docModalScrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [selectedDoc?.id]);

  // Document modal navigation
  const handleNextDoc = () => {
    if (!selectedDoc) return;
    const idx = CORPORATE_DOCUMENTS.findIndex((d) => d.id === selectedDoc.id);
    const nextIdx = idx < CORPORATE_DOCUMENTS.length - 1 ? idx + 1 : 0;
    setSelectedDoc(CORPORATE_DOCUMENTS[nextIdx]);
  };

  const handlePrevDoc = () => {
    if (!selectedDoc) return;
    const idx = CORPORATE_DOCUMENTS.findIndex((d) => d.id === selectedDoc.id);
    const prevIdx = idx > 0 ? idx - 1 : CORPORATE_DOCUMENTS.length - 1;
    setSelectedDoc(CORPORATE_DOCUMENTS[prevIdx]);
  };

  // Motion modal navigation
  const handleNextMotion = () => {
    if (!selectedMotion) return;
    const idx = MOTION_PRODUCT_ADS.findIndex((m) => m.id === selectedMotion.id);
    const nextIdx = idx < MOTION_PRODUCT_ADS.length - 1 ? idx + 1 : 0;
    setSelectedMotion(MOTION_PRODUCT_ADS[nextIdx]);
  };

  const handlePrevMotion = () => {
    if (!selectedMotion) return;
    const idx = MOTION_PRODUCT_ADS.findIndex((m) => m.id === selectedMotion.id);
    const prevIdx = idx > 0 ? idx - 1 : MOTION_PRODUCT_ADS.length - 1;
    setSelectedMotion(MOTION_PRODUCT_ADS[prevIdx]);
  };

  // Keyboard support for modals
  useEffect(() => {
    if (lightboxState) return;
    if (!selectedDoc && !selectedMotion) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDoc(null);
        setSelectedMotion(null);
      } else if (e.key === 'ArrowRight') {
        if (selectedDoc) handleNextDoc();
        if (selectedMotion) handleNextMotion();
      } else if (e.key === 'ArrowLeft') {
        if (selectedDoc) handlePrevDoc();
        if (selectedMotion) handlePrevMotion();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedDoc, selectedMotion, lightboxState]);

  const openAdGroupLightbox = (group: ProductAdAsset[], index: number, title: string) => {
    setLightboxState({
      images: group.map((a) => a.src),
      index,
      title,
    });
  };

  const totalDocs = CORPORATE_DOCUMENTS.length;
  const totalAds = ALL_STATIC_PRODUCT_ADS.length + MOTION_PRODUCT_ADS.length;

  const honor600Falcao = HONOR_600_ADS.slice(0, 3);
  const honor600Producto = HONOR_600_ADS.slice(3, 6);
  const hm8lSet02 = HM8L_STATIC_SETS.slice(0, 3);
  const hm8lSet03 = HM8L_STATIC_SETS.slice(3, 6);
  const activeCarouselSlides =
    carouselFormat === 'post' ? HM8L_CAROUSEL_POSTS : HM8L_CAROUSEL_STORIES;

  const filteredStaticAds =
    adFilter === 'all' || adFilter === 'motion'
      ? ALL_STATIC_PRODUCT_ADS
      : ALL_STATIC_PRODUCT_ADS.filter((a) => a.format === adFilter);

  const batteryMotions = MOTION_PRODUCT_ADS.filter((m) => m.capsuleId === 'battery');
  const waterproofMotions = MOTION_PRODUCT_ADS.filter((m) => m.capsuleId === 'waterproof');

  return (
    <div className="bg-[#f8f8f7] text-[#0e0e0e]">
      {/* Page Hero / Monograph Header */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-10 pt-24 pb-12 md:pt-28 md:pb-16">
        {/* Quiet top editorial line */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-black/[0.08] text-xs font-mono text-neutral-500">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <button
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-[#0e0e0e] hover:text-neutral-600 transition-colors cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>{t.backToPortfolio}</span>
            </button>
            <span className="text-neutral-300 hidden sm:inline">/</span>
            <span className="hidden sm:inline">{t.kicker}</span>
          </div>

          <div
            className="flex items-center gap-2 tracking-wider"
            role="group"
            aria-label="Language"
          >
            <button
              onClick={() => onLanguageChange('en')}
              className={`cursor-pointer transition-colors ${
                language === 'en'
                  ? 'text-[#0e0e0e] font-medium underline underline-offset-4'
                  : 'text-neutral-400 hover:text-[#0e0e0e]'
              }`}
            >
              EN
            </button>
            <span className="text-neutral-300">/</span>
            <button
              onClick={() => onLanguageChange('es')}
              className={`cursor-pointer transition-colors ${
                language === 'es'
                  ? 'text-[#0e0e0e] font-medium underline underline-offset-4'
                  : 'text-neutral-400 hover:text-[#0e0e0e]'
              }`}
            >
              ES
            </button>
          </div>
        </div>

        {/* Title & Lead Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.35rem,4.8vw,4.25rem)] leading-[1.05] tracking-[-0.03em] font-medium text-[#0e0e0e] text-balance"
            >
              {t.headlineLead}{' '}
              <span className="font-serif italic font-normal text-neutral-500">
                {t.headlineAccent}
              </span>
            </motion.h1>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-4">
            <p className="text-sm md:text-[15px] text-neutral-600 leading-relaxed lg:text-right">
              {t.subtitle}
            </p>
            <a
              href={CORPORATE_DRIVE_FOLDER_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-[#0e0e0e] border-b border-black/25 hover:border-[#0e0e0e] pb-0.5 transition-colors"
            >
              <span>{t.driveLink}</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        {/* 4-Column Hairline Metrics Strip */}
        <div className="mt-14 pt-8 border-t border-black/[0.08] grid grid-cols-2 md:grid-cols-4 gap-8">
          {t.metrics.map((metric) => (
            <div key={metric.label}>
              <div className="font-display text-2xl md:text-3xl font-medium tracking-tight tabular-nums text-[#0e0e0e]">
                {metric.value}
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Two-Part Division Tabs */}
        <div className="mt-12 flex items-center gap-7 overflow-x-auto no-scrollbar border-b border-black/[0.08]">
          {(
            [
              { id: 'all', label: t.tabs.all, count: totalDocs + totalAds },
              { id: 'docs', label: t.tabs.docs, count: totalDocs },
              { id: 'ads', label: t.tabs.ads, count: totalAds },
            ] as const
          ).map((tab) => {
            const active = sectionTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSectionTab(tab.id)}
                className={`pb-3.5 text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-2 border-b-2 -mb-px ${
                  active
                    ? 'border-[#0e0e0e] text-[#0e0e0e] font-medium'
                    : 'border-transparent text-neutral-500 hover:text-[#0e0e0e]'
                }`}
              >
                <span>{tab.label}</span>
                <span className="font-mono text-[11px] tabular-nums text-neutral-400">
                  {String(tab.count).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* PART 01: DOCUMENTOS CORPORATIVOS Y DE VENTA                           */}
      {/* ===================================================================== */}
      {(sectionTab === 'all' || sectionTab === 'docs') && (
        <section className="max-w-[1400px] mx-auto px-6 md:px-10 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-black/[0.08]">
            <div className="lg:col-span-7">
              <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-2.5">
                {t.part1.chapter}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-medium tracking-[-0.025em] text-[#0e0e0e] text-balance">
                {t.part1.title}
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm text-neutral-600 leading-relaxed">
              {t.part1.subtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
            {CORPORATE_DOCUMENTS.map((doc, idx) => (
              <motion.article
                key={doc.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.05 }}
                onClick={() => setSelectedDoc(doc)}
                className="group cursor-pointer flex flex-col"
              >
                {/* Unobstructed editorial preview frame */}
                <div className="relative overflow-hidden rounded-lg bg-[#efefe9] aspect-[16/10] border border-black/[0.06]">
                  <SmartImage
                    src={doc.cover}
                    alt={doc.title[language]}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    containerClassName="w-full h-full"
                    unavailableText={unavailableText}
                  />
                </div>

                {/* Clean unboxed metadata */}
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-[15px] font-medium tracking-[-0.01em] text-[#0e0e0e] group-hover:text-neutral-600 transition-colors truncate">
                      {doc.title[language]}
                    </h3>
                    <p className="mt-1 text-xs text-neutral-500 truncate">
                      <span>{doc.client}</span>
                      <span className="mx-1.5 text-neutral-300">·</span>
                      <span>{doc.docType[language]}</span>
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] text-neutral-400">
                      {doc.specs} ·{' '}
                      {t.part1.pagesLabel(doc.pages.length, doc.isContinuousScroll)}
                    </p>
                  </div>

                  <div className="text-right shrink-0 font-mono tabular-nums">
                    <span className="block text-xs text-neutral-600">{doc.year}</span>
                    <span className="block text-[11px] text-neutral-400 mt-0.5">
                      {doc.index}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      )}

      {/* ===================================================================== */}
      {/* PART 02: PRODUCT ADS (BANNER, POST, STORY & MOTION)                   */}
      {/* ===================================================================== */}
      {(sectionTab === 'all' || sectionTab === 'ads') && (
        <section className="max-w-[1400px] mx-auto px-6 md:px-10 py-14 md:py-24 border-t border-black/[0.08]">
          {/* Part 02 Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-black/[0.08]">
            <div className="lg:col-span-7">
              <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-2.5">
                {t.part2.chapter}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-medium tracking-[-0.025em] text-[#0e0e0e] text-balance">
                {t.part2.title}
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm text-neutral-600 leading-relaxed">
              {t.part2.subtitle}
            </p>
          </div>

          {/* Interactive Format Filter Bar */}
          <div className="mt-8 mb-14 flex flex-wrap items-center gap-1.5 p-1 bg-black/[0.04] rounded-lg w-fit max-w-full overflow-x-auto">
            {(
              [
                { id: 'all', label: t.part2.formatFilterAll },
                { id: '1:1', label: t.part2.formatFilterPost },
                { id: '9:16', label: t.part2.formatFilterStory },
                { id: '16:9', label: t.part2.formatFilterBanner },
                { id: 'motion', label: t.part2.formatFilterMotion },
              ] as const
            ).map((opt) => {
              const active = adFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setAdFilter(opt.id)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#f8f8f7] text-[#0e0e0e] shadow-xs'
                      : 'text-neutral-600 hover:text-[#0e0e0e]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* VIEW A: Organized by Campaign & Creative Suite (default 'all') */}
          {adFilter === 'all' && (
            <div className="space-y-20">
              {/* Campaign 1: HONOR 600 — Launch Performance Suite */}
              <div>
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-5 mb-8 border-b border-black/[0.08]">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-medium tracking-tight text-[#0e0e0e]">
                      {t.part2.honor600Title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-2xl">
                      {t.part2.honor600Subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-neutral-400 shrink-0">
                    06 pieces · 2026
                  </span>
                </div>

                {/* Territory 01: Falcao Edition */}
                <div className="mb-10">
                  <div className="flex items-center justify-between mb-4 text-xs font-mono text-neutral-500">
                    <span>01. {honor600Falcao[0].series[language]}</span>
                    <span className="text-neutral-400">1:1 · 9:16 · 16:9</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {honor600Falcao.map((ad, idx) => (
                      <UncroppedAdCard
                        key={ad.id}
                        ad={ad}
                        language={language}
                        expandLabel={t.part2.expandAd}
                        onClick={() =>
                          openAdGroupLightbox(
                            honor600Falcao,
                            idx,
                            `${ad.campaign} — ${ad.series[language]}`
                          )
                        }
                      />
                    ))}
                  </div>
                </div>

                {/* Territory 02: Product Focus */}
                <div>
                  <div className="flex items-center justify-between mb-4 text-xs font-mono text-neutral-500">
                    <span>02. {honor600Producto[0].series[language]}</span>
                    <span className="text-neutral-400">1:1 · 9:16 · 16:9</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {honor600Producto.map((ad, idx) => (
                      <UncroppedAdCard
                        key={ad.id}
                        ad={ad}
                        language={language}
                        expandLabel={t.part2.expandAd}
                        onClick={() =>
                          openAdGroupLightbox(
                            honor600Producto,
                            idx,
                            `${ad.campaign} — ${ad.series[language]}`
                          )
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Campaign 2: HONOR Magic8 Lite — Meta Carousel Narrative */}
              <div>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 mb-8 border-b border-black/[0.08]">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-medium tracking-tight text-[#0e0e0e]">
                      {t.part2.hm8lCarouselTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-2xl">
                      {t.part2.hm8lCarouselSubtitle}
                    </p>
                  </div>

                  {/* Interactive Post vs Story Switcher */}
                  <div className="flex items-center gap-1 p-1 bg-black/[0.04] rounded-lg shrink-0 self-start md:self-auto">
                    <button
                      onClick={() => setCarouselFormat('post')}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        carouselFormat === 'post'
                          ? 'bg-[#f8f8f7] text-[#0e0e0e] shadow-xs'
                          : 'text-neutral-600 hover:text-[#0e0e0e]'
                      }`}
                    >
                      {t.part2.carouselPostBtn}
                    </button>
                    <button
                      onClick={() => setCarouselFormat('story')}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        carouselFormat === 'story'
                          ? 'bg-[#f8f8f7] text-[#0e0e0e] shadow-xs'
                          : 'text-neutral-600 hover:text-[#0e0e0e]'
                      }`}
                    >
                      {t.part2.carouselStoryBtn}
                    </button>
                  </div>
                </div>

                {/* 4-Slide Sequence — Uncropped Exact Proportions */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                  {activeCarouselSlides.map((slide, idx) => (
                    <article
                      key={slide.id}
                      onClick={() =>
                        openAdGroupLightbox(
                          activeCarouselSlides,
                          idx,
                          `${slide.campaign} — ${slide.series[language]}`
                        )
                      }
                      className="group cursor-pointer flex flex-col"
                    >
                      <div
                        className={`relative overflow-hidden rounded-lg bg-[#efefe9] border border-black/[0.06] ${
                          carouselFormat === 'post' ? 'aspect-square' : 'aspect-[9/16]'
                        }`}
                      >
                        <SmartImage
                          src={slide.src}
                          alt={slide.title[language]}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                          containerClassName="w-full h-full"
                          unavailableText={unavailableText}
                        />
                      </div>
                      <div className="mt-2.5 flex items-baseline justify-between gap-2 text-xs">
                        <span className="font-display font-medium text-[#0e0e0e] truncate">
                          {String(idx + 1).padStart(2, '0')} / 04
                        </span>
                        <span className="font-mono text-[11px] tabular-nums text-neutral-400">
                          {slide.dimensions}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* Campaign 3: HONOR Magic8 Lite — Key Visual Ad Sets */}
              <div>
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-5 mb-8 border-b border-black/[0.08]">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl font-medium tracking-tight text-[#0e0e0e]">
                      {t.part2.hm8lStaticTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-2xl">
                      {t.part2.hm8lStaticSubtitle}
                    </p>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-neutral-400 shrink-0">
                    06 pieces · 2026
                  </span>
                </div>

                <div className="space-y-10">
                  <div>
                    <div className="flex items-center justify-between mb-4 text-xs font-mono text-neutral-500">
                      <span>01. {hm8lSet02[0].series[language]}</span>
                      <span className="text-neutral-400">1:1 · 9:16 · 16:9</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {hm8lSet02.map((ad, idx) => (
                        <UncroppedAdCard
                          key={ad.id}
                          ad={ad}
                          language={language}
                          expandLabel={t.part2.expandAd}
                          onClick={() =>
                            openAdGroupLightbox(
                              hm8lSet02,
                              idx,
                              `${ad.campaign} — ${ad.series[language]}`
                            )
                          }
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4 text-xs font-mono text-neutral-500">
                      <span>02. {hm8lSet03[0].series[language]}</span>
                      <span className="text-neutral-400">1:1 · 9:16 · 16:9</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {hm8lSet03.map((ad, idx) => (
                        <UncroppedAdCard
                          key={ad.id}
                          ad={ad}
                          language={language}
                          expandLabel={t.part2.expandAd}
                          onClick={() =>
                            openAdGroupLightbox(
                              hm8lSet03,
                              idx,
                              `${ad.campaign} — ${ad.series[language]}`
                            )
                          }
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VIEW B: Filtered Static Format Grid (1:1, 9:16, or 16:9) */}
          {adFilter !== 'all' && adFilter !== 'motion' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {filteredStaticAds.map((ad, idx) => (
                <UncroppedAdCard
                  key={ad.id}
                  ad={ad}
                  language={language}
                  expandLabel={t.part2.expandAd}
                  onClick={() =>
                    openAdGroupLightbox(
                      filteredStaticAds,
                      idx,
                      `${ad.formatLabel[language]} — Product Ads`
                    )
                  }
                />
              ))}
            </div>
          )}

          {/* MOTION PRODUCT ADS BAND (shown in 'all' and 'motion' filters) */}
          {(adFilter === 'all' || adFilter === 'motion') && (
            <div className={`${adFilter === 'all' ? 'mt-20' : ''} rounded-xl bg-[#0B0B0B] text-[#f5f5f3] p-6 sm:p-10 md:p-12`}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/[0.1]">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 mb-2">
                    Motion Ads · MP4 · 15s
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-[#f5f5f3]">
                    {t.part2.motionTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#a3a3a0] mt-2 max-w-2xl leading-relaxed">
                    {t.part2.motionSubtitle}
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-neutral-500 shrink-0">
                  06 deliverables · 1:1 / 16:9 / 9:16
                </span>
              </div>

              <div className="mt-10 space-y-12">
                {[
                  { index: '01', items: batteryMotions },
                  { index: '02', items: waterproofMotions },
                ].map((group) => (
                  <div key={group.index}>
                    <div className="flex items-center justify-between mb-5 text-xs font-mono text-neutral-400">
                      <span className="text-[#f5f5f3]">
                        {group.index}. {group.items[0].capsuleTitle[language]}
                      </span>
                      <span>{group.items[0].campaign} · 15s</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {group.items.map((motionAd) => (
                        <article
                          key={motionAd.id}
                          onClick={() => setSelectedMotion(motionAd)}
                          className="group cursor-pointer flex flex-col"
                        >
                          <div className="relative aspect-[4/3] rounded-lg bg-[#151515] border border-white/[0.08] p-4 flex items-center justify-center overflow-hidden">
                            <img
                              src={motionAd.posterSrc}
                              alt={`${motionAd.capsuleTitle[language]} — ${motionAd.formatLabel[language]}`}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="max-w-full max-h-full w-auto h-auto object-contain rounded-[3px] opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500 ease-out"
                            />
                            <div className="absolute inset-0 bg-black/15 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                              <div className="w-11 h-11 rounded-full bg-[#f8f8f7]/95 text-[#0e0e0e] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                                <Play size={15} fill="currentColor" className="ml-0.5" />
                              </div>
                            </div>
                          </div>

                          <div className="mt-3 flex items-baseline justify-between gap-2">
                            <span className="font-display text-sm font-medium text-[#f5f5f3] group-hover:text-neutral-300 transition-colors">
                              {motionAd.formatLabel[language]}
                            </span>
                            <span className="font-mono text-[11px] tabular-nums text-neutral-400 group-hover:text-[#f5f5f3] transition-colors">
                              {motionAd.duration} · {t.part2.playCapsule}
                            </span>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* ===================================================================== */}
      {/* CORPORATE DOCUMENT MONOGRAPH VIEWER MODAL                             */}
      {/* ===================================================================== */}
      <AnimatePresence>
        {selectedDoc && (
          <motion.div
            ref={docModalScrollRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#f8f8f7] overflow-y-auto"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 bg-[#f8f8f7]/95 backdrop-blur-md border-b border-black/[0.08]">
              <div className="max-w-[1160px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-xs font-mono">
                  <button
                    onClick={handlePrevDoc}
                    className="inline-flex items-center gap-1 text-neutral-600 hover:text-[#0e0e0e] transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={15} />
                    <span className="hidden sm:inline">{t.docModal.prev}</span>
                  </button>
                  <span className="text-neutral-400 tabular-nums">
                    {selectedDoc.index} / {String(CORPORATE_DOCUMENTS.length).padStart(2, '0')}
                  </span>
                  <button
                    onClick={handleNextDoc}
                    className="inline-flex items-center gap-1 text-neutral-600 hover:text-[#0e0e0e] transition-colors cursor-pointer"
                  >
                    <span className="hidden sm:inline">{t.docModal.next}</span>
                    <ChevronRight size={15} />
                  </button>
                </div>

                <button
                  onClick={() => setSelectedDoc(null)}
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-neutral-600 hover:text-[#0e0e0e] transition-colors cursor-pointer"
                >
                  <span>{t.docModal.close}</span>
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Monograph Body */}
            <div className="max-w-[1160px] mx-auto px-6 md:px-10 pt-12 pb-24">
              <div className="max-w-3xl">
                <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400 mb-3">
                  {t.part1.chapter} · {selectedDoc.docType[language]}
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08] text-[#0e0e0e]">
                  {selectedDoc.title[language]}
                </h2>
                <p className="mt-5 text-base md:text-lg text-neutral-600 leading-relaxed">
                  {selectedDoc.description[language]}
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-black/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-400 mb-1">
                    {t.docModal.client}
                  </span>
                  <span className="text-[#0e0e0e] font-medium">{selectedDoc.client}</span>
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-400 mb-1">
                    {t.docModal.year}
                  </span>
                  <span className="font-mono tabular-nums text-[#0e0e0e]">
                    {selectedDoc.year}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-400 mb-1">
                    {t.docModal.specs}
                  </span>
                  <span className="font-mono text-xs text-[#0e0e0e]">
                    {selectedDoc.specs}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-400 mb-1">
                    {t.docModal.sourceFile}
                  </span>
                  <a
                    href={selectedDoc.driveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#0e0e0e] border-b border-black/25 hover:border-[#0e0e0e] pb-0.5 transition-colors"
                  >
                    <span>{t.docModal.openDrive}</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>

              {/* Plates / Continuous Webpage Canvas */}
              <div className="mt-14">
                <div className="pb-4 mb-8 border-b border-black/[0.08] text-xs text-neutral-500">
                  {selectedDoc.isContinuousScroll
                    ? t.docModal.scrollHint
                    : t.docModal.spreadHint}
                </div>

                {selectedDoc.isContinuousScroll ? (
                  /* Seamless full-page webpage scroll canvas */
                  <div className="rounded-lg overflow-hidden border border-black/[0.08] bg-white shadow-sm">
                    {selectedDoc.pages.map((src, idx) => (
                      <div
                        key={src}
                        onClick={() =>
                          setLightboxState({
                            images: selectedDoc.pages,
                            index: idx,
                            title: selectedDoc.title[language],
                          })
                        }
                        className="cursor-zoom-in block leading-none"
                      >
                        <SmartImage
                          src={src}
                          alt={`${selectedDoc.title[language]} — Section ${idx + 1}`}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          className="w-full h-auto block"
                          containerClassName="w-full"
                          unavailableText={unavailableText}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Editorial print spreads / slide plates */
                  <div className="space-y-8">
                    {selectedDoc.pages.map((src, idx) => (
                      <div key={src} className="space-y-2.5">
                        <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400">
                          <span>
                            {t.docModal.plateLabel(idx + 1, selectedDoc.pages.length)}
                          </span>
                          <span>{selectedDoc.specs}</span>
                        </div>
                        <div
                          onClick={() =>
                            setLightboxState({
                              images: selectedDoc.pages,
                              index: idx,
                              title: selectedDoc.title[language],
                            })
                          }
                          className="group relative overflow-hidden rounded-lg bg-[#efefe9] border border-black/[0.06] cursor-zoom-in"
                        >
                          <SmartImage
                            src={src}
                            alt={`${selectedDoc.title[language]} — ${idx + 1}`}
                            loading={idx < 2 ? 'eager' : 'lazy'}
                            className="w-full h-auto block"
                            containerClassName="w-full"
                            unavailableText={unavailableText}
                          />
                          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#0e0e0e]/85 text-[#f8f8f7] px-3 py-1.5 rounded-full text-[11px] font-mono inline-flex items-center gap-1.5 pointer-events-none">
                            <ZoomIn size={12} />
                            <span>{t.part2.expandAd}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================================================================== */}
      {/* MOTION PRODUCT AD THEATER MODAL                                       */}
      {/* ===================================================================== */}
      <AnimatePresence>
        {selectedMotion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-[#0B0B0B] text-[#f5f5f3] flex flex-col md:grid md:grid-cols-12 overflow-hidden"
          >
            {/* Top Bar */}
            <div className="absolute top-0 left-0 right-0 px-6 md:px-10 h-16 flex justify-between items-center z-[120] border-b border-white/[0.08] bg-[#0B0B0B]/90 backdrop-blur-md">
              <span className="text-xs uppercase tracking-[0.14em] text-neutral-400 font-mono tabular-nums">
                {t.motionModal.label} ·{' '}
                {String(
                  MOTION_PRODUCT_ADS.findIndex((m) => m.id === selectedMotion.id) + 1
                ).padStart(2, '0')}{' '}
                / {String(MOTION_PRODUCT_ADS.length).padStart(2, '0')}
              </span>
              <button
                onClick={() => setSelectedMotion(null)}
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-neutral-300 hover:text-white transition-colors cursor-pointer"
              >
                <span>{t.motionModal.close}</span>
                <X size={16} />
              </button>
            </div>

            {/* Video Stage */}
            <div className="md:col-span-8 bg-[#050505] flex items-center justify-center relative px-6 pt-20 pb-8 md:py-24">
              <div className="absolute inset-x-4 md:inset-x-8 top-1/2 -translate-y-1/2 flex justify-between z-10 pointer-events-none">
                <button
                  onClick={handlePrevMotion}
                  aria-label={t.motionModal.prev}
                  className="w-10 h-10 rounded-full border border-white/15 bg-[#0B0B0B]/80 flex items-center justify-center text-white hover:bg-white hover:text-[#0e0e0e] transition-all pointer-events-auto cursor-pointer"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={handleNextMotion}
                  aria-label={t.motionModal.next}
                  className="w-10 h-10 rounded-full border border-white/15 bg-[#0B0B0B]/80 flex items-center justify-center text-white hover:bg-white hover:text-[#0e0e0e] transition-all pointer-events-auto cursor-pointer"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="max-w-full max-h-[60vh] md:max-h-[78vh] flex items-center justify-center">
                <video
                  key={selectedMotion.videoSrc}
                  src={selectedMotion.videoSrc}
                  poster={selectedMotion.posterSrc}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="max-h-[60vh] md:max-h-[78vh] max-w-full rounded-lg border border-white/10 shadow-2xl bg-black"
                />
              </div>
            </div>

            {/* Specs Sidebar */}
            <div className="md:col-span-4 bg-[#0B0B0B] p-6 md:p-12 md:pt-24 flex flex-col justify-between overflow-y-auto border-t md:border-t-0 md:border-l border-white/[0.08]">
              <div className="space-y-8">
                <div>
                  <span className="text-xs uppercase tracking-[0.14em] font-mono text-neutral-500 block mb-3">
                    {selectedMotion.campaign}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-[#f5f5f3]">
                    {selectedMotion.capsuleTitle[language]}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-6">
                  <div>
                    <span className="block text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-500 mb-1">
                      {t.motionModal.format}
                    </span>
                    <span className="text-sm text-[#f5f5f3]">
                      {selectedMotion.formatLabel[language]}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-500 mb-1">
                      {t.motionModal.duration}
                    </span>
                    <span className="text-sm font-mono tabular-nums text-[#f5f5f3]">
                      {selectedMotion.duration}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="block text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-500 mb-1">
                      {t.motionModal.campaign}
                    </span>
                    <span className="text-sm text-[#f5f5f3]">
                      {selectedMotion.campaign}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={selectedMotion.driveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#f5f5f3] border-b border-white/40 pb-1 hover:border-white transition-colors"
                  >
                    <span>{t.motionModal.openDrive}</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>

              {/* Quick Format Switcher for same capsule */}
              <div className="border-t border-white/[0.08] pt-6 mt-8">
                <span className="block text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-500 mb-3">
                  {t.motionModal.format}
                </span>
                <div className="flex flex-wrap gap-2">
                  {MOTION_PRODUCT_ADS.filter(
                    (m) => m.capsuleId === selectedMotion.capsuleId
                  ).map((variant) => {
                    const isCurrent = variant.id === selectedMotion.id;
                    return (
                      <button
                        key={variant.id}
                        onClick={() => setSelectedMotion(variant)}
                        className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-[#f5f5f3] text-[#0e0e0e] font-medium'
                            : 'bg-white/[0.06] text-neutral-300 hover:bg-white/[0.12]'
                        }`}
                      >
                        {variant.format}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================================================================== */}
      {/* FULLSCREEN IMAGE LIGHTBOX FOR DOCS & STATIC ADS                       */}
      {/* ===================================================================== */}
      <AnimatePresence>
        {lightboxState && (
          <ImageLightbox
            images={lightboxState.images}
            initialIndex={lightboxState.index}
            title={lightboxState.title}
            language={language}
            onClose={() => setLightboxState(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
