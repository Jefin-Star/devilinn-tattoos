import {ArrowLeft, ArrowRight, Maximize2, X} from 'lucide-react';
import {useCallback, useEffect, useMemo, useState} from 'react';
import {PortfolioItem, STUDIO_CONFIG} from '../data/studioConfig';
import {FlashPlateSvg} from './FlashPlateSvg';

interface PortfolioProps {
  onRequestSimilar: (item: PortfolioItem) => void;
}

const STYLE_FILTERS = [
  'All Work',
  'Blackwork',
  'Micro-Realism',
  'Sacred Geometry',
] as const;

type StyleFilter = (typeof STYLE_FILTERS)[number];

export function Portfolio({onRequestSimilar}: PortfolioProps) {
  const [activeFilter, setActiveFilter] = useState<StyleFilter>('All Work');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All Work') return STUDIO_CONFIG.portfolio;
    return STUDIO_CONFIG.portfolio.filter((item) => item.style === activeFilter);
  }, [activeFilter]);

  const activeItem = selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  const handleClose = useCallback(() => setSelectedIndex(null), []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  return (
    <section id="portfolio" className="py-20 sm:py-28 bg-white border-b border-black/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-black font-semibold mb-2">
              Artist Portfolio
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-semibold text-black tracking-tight"
              style={{textWrap: 'balance'}}
            >
              Selected Works & Studio Flash
            </h2>
          </div>

          {/* Interactive Style Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter tattoo portfolio by style"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-black/20 rounded-lg self-start lg:self-auto"
          >
            {STYLE_FILTERS.map((style) => {
              const isActive = activeFilter === style;
              return (
                <button
                  key={style}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => {
                    setActiveFilter(style);
                    setSelectedIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                    isActive
                      ? 'bg-[#E11D48] text-white'
                      : 'text-black hover:bg-zinc-100'
                  }`}
                >
                  {style}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => {
            const isBroken = brokenImages[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="group text-left bg-white border border-black/15 hover:border-black rounded-xl overflow-hidden transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] flex flex-col"
              >
                <div className="aspect-[4/5] w-full bg-white relative overflow-hidden">
                  {item.image && !isBroken ? (
                    <img
                      src={item.image}
                      alt={`${item.title} — ${item.style} tattoo by ${item.artist}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({
                          ...prev,
                          [item.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <FlashPlateSvg variant={item.flashVariant ?? 'serpent'} />
                  )}

                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-white via-white/95 to-transparent"
                  />

                  <span className="absolute top-3 right-3 w-9 h-9 rounded-md bg-white/90 border border-black/25 text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </span>

                  <div className="absolute bottom-0 inset-x-0 p-5">
                    <p className="text-xs font-medium text-black mb-1">
                      {item.style} · {item.artist}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-black leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-black/15 flex items-center justify-between text-xs text-black bg-white">
                  <span>{item.placement}</span>
                  <span className="tabular-nums font-medium text-black">{item.dimensions}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Modal Zoom Lightbox */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-white/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={handleClose}
        >
          <div
            className="relative w-full max-w-5xl bg-white border border-black/20 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[90vh] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-md bg-white hover:bg-zinc-100 border border-black/25 text-black flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Media Pane */}
            <div className="lg:col-span-7 bg-white flex items-center justify-center relative min-h-[300px] max-h-[52vh] lg:max-h-[85vh] overflow-hidden">
              {activeItem.image && !brokenImages[activeItem.id] ? (
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              ) : (
                <FlashPlateSvg variant={activeItem.flashVariant ?? 'serpent'} />
              )}

              {filteredItems.length > 1 && (
                <div className="absolute bottom-4 inset-x-4 flex items-center justify-between pointer-events-none">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous piece"
                    className="pointer-events-auto w-10 h-10 rounded-md bg-white hover:bg-zinc-100 border border-black/25 text-black flex items-center justify-center transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next piece"
                    className="pointer-events-auto w-10 h-10 rounded-md bg-white hover:bg-zinc-100 border border-black/25 text-black flex items-center justify-center transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Modal Info Pane */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto border-t lg:border-t-0 lg:border-l border-black/15 bg-white">
              <div>
                <p className="text-xs text-[#E11D48] font-semibold mb-2">
                  {activeItem.style} · {activeItem.artist}
                </p>
                <h3 className="font-display text-3xl font-semibold text-black tracking-tight mb-4">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-black leading-relaxed mb-6">
                  {activeItem.description}
                </p>

                <dl className="divide-y divide-black/15 border-y border-black/15 text-sm mb-6">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-black">Placement</dt>
                    <dd className="text-black font-semibold text-right">{activeItem.placement}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-black">Dimensions</dt>
                    <dd className="text-black font-semibold tabular-nums text-right">
                      {activeItem.dimensions}
                    </dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-black">Session Time</dt>
                    <dd className="text-black font-semibold tabular-nums text-right">
                      {activeItem.sessionTime}
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() => {
                  onRequestSimilar(activeItem);
                  handleClose();
                  document.getElementById('booking')?.scrollIntoView({behavior: 'smooth'});
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                <span>Request Custom Piece Like This</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
