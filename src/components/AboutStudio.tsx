import {ArrowRight, ShieldCheck} from 'lucide-react';
import {useMemo, useState} from 'react';
import {calculateEstimatedPrice, STUDIO_CONFIG} from '../data/studioConfig';

interface AboutStudioProps {
  onSelectArtist: (artistName: string) => void;
  onApplyEstimate: (ideaAndSize: string) => void;
}

export function AboutStudio({onSelectArtist, onApplyEstimate}: AboutStudioProps) {
  const [widthIn, setWidthIn] = useState<number>(3);
  const [heightIn, setHeightIn] = useState<number>(2);
  const [portraitError, setPortraitError] = useState(false);

  const areaSqIn = useMemo(() => {
    const raw = widthIn * heightIn;
    return Math.max(1, Math.round(raw * 10) / 10);
  }, [widthIn, heightIn]);

  const estimatedPrice = useMemo(() => calculateEstimatedPrice(areaSqIn), [areaSqIn]);
  const regularPrice = useMemo(() => {
    if (areaSqIn <= STUDIO_CONFIG.pricing.minimumCoverageSqIn) {
      return STUDIO_CONFIG.pricing.regularPerSqInch * STUDIO_CONFIG.pricing.minimumCoverageSqIn;
    }
    return Math.round(areaSqIn * STUDIO_CONFIG.pricing.regularPerSqInch);
  }, [areaSqIn]);

  const todayName = useMemo(() => {
    return new Intl.DateTimeFormat('en-US', {weekday: 'long'}).format(new Date());
  }, []);

  const handleUseEstimate = () => {
    onApplyEstimate(
      `Estimated size: ${widthIn} × ${heightIn} in (${areaSqIn} sq. in., approx. ${STUDIO_CONFIG.pricing.currency}${estimatedPrice.toLocaleString('en-IN')}) — `
    );
    const el = document.getElementById('booking');
    el?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <section id="about" className="py-20 sm:py-28 bg-white border-b border-black/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Studio Philosophy & Clinical Safety */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-black font-semibold mb-3">
              About Our Studio
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-semibold text-black tracking-tight leading-tight mb-6"
              style={{textWrap: 'balance'}}
            >
              Crafted for Permanence, Anchored in Clinical Hygiene
            </h2>
            <p className="text-black leading-relaxed mb-6">
              Every tattoo at {STUDIO_CONFIG.brandName} begins as an unhurried one-on-one
              conversation. Rather than pulling generic templates off a wall, our artists draft
              original compositions tailored to your muscle flow, skin tone, and long-term aging.
            </p>
            <div className="inline-flex items-center gap-2.5 text-sm text-black font-medium pt-2">
              <ShieldCheck className="w-5 h-5 text-[#E11D48] shrink-0" />
              <span>Hospital-grade sterilization & single-use sealed equipment on every client</span>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-black/15 border-y border-black/15">
            {STUDIO_CONFIG.safetyStandards.map((item) => (
              <div key={item.index} className="py-6 flex flex-col sm:flex-row gap-4 sm:gap-8">
                <span className="font-display text-2xl font-semibold text-[#E11D48] tabular-nums shrink-0">
                  {item.index}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-black mb-1.5">{item.title}</h3>
                  <p className="text-sm text-black leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resident Artists */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-black tracking-tight">
                Meet the Artists Behind the Machine
              </h2>
            </div>
            <p className="text-sm text-black max-w-md">
              Select an artist below to reserve a private consultation or request a custom sleeve
              design.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            {STUDIO_CONFIG.artists.map((artist) => (
              <article
                key={artist.id}
                className="bg-white border border-black/15 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] bg-white border-b border-black/15 overflow-hidden relative flex items-center justify-center">
                    {artist.image && !portraitError ? (
                      <img
                        src={artist.image}
                        alt={`${artist.name} — ${artist.role} at DEVILINN TATTOOS`}
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitError(true)}
                        className="w-full h-full object-cover object-top scale-[1.06]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-white">
                        <span className="font-display text-5xl font-semibold text-black tracking-tight mb-2">
                          {artist.name
                            .split(' ')
                            .map((n) => n[0])
                            .join('')}
                        </span>
                        <span className="text-xs tracking-widest uppercase text-black font-medium">
                          {artist.role}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <p className="text-xs text-black mb-1">
                      {artist.role}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-black mb-2">
                      {artist.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#E11D48] mb-3">{artist.specialty}</p>
                    <p className="text-sm text-black leading-relaxed">{artist.bio}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectArtist(artist.name);
                      document.getElementById('booking')?.scrollIntoView({behavior: 'smooth'});
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-black bg-white hover:bg-zinc-100 border border-black/25 hover:border-black rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                  >
                    <span>Book with {artist.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Pricing Offer + Interactive Estimator + Studio Hours */}
        <div id="pricing" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Special Offer & Interactive Price Estimator */}
          <div className="lg:col-span-7 bg-white border border-black/15 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#E11D48] font-semibold mb-2">
                {STUDIO_CONFIG.pricing.offerHeadline}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-black tracking-tight mb-4">
                <span className="text-[#E11D48]">
                  {STUDIO_CONFIG.pricing.currency}
                  {STUDIO_CONFIG.pricing.offerPerSqInch}
                </span>{' '}
                per sq. inch{' '}
                <span className="text-xl sm:text-2xl text-black line-through font-normal ml-2 tabular-nums opacity-50">
                  {STUDIO_CONFIG.pricing.currency}
                  {STUDIO_CONFIG.pricing.regularPerSqInch}
                </span>
              </h2>
              <p className="text-sm sm:text-base text-black leading-relaxed mb-8">
                {STUDIO_CONFIG.pricing.offerSummary}
              </p>

              {/* Size Estimator */}
              <div className="border-t border-black/15 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className="text-sm font-semibold text-black">
                    Quick Tattoo Size Estimator
                  </h3>
                  <span className="text-xs text-black tabular-nums">
                    Min {STUDIO_CONFIG.pricing.currency}
                    {STUDIO_CONFIG.pricing.minimumCharge.toLocaleString('en-IN')} up to{' '}
                    {STUDIO_CONFIG.pricing.minimumCoverageSqIn} sq. in.
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                  <div>
                    <div className="flex justify-between text-xs text-black mb-2">
                      <label htmlFor="est-width">Width (inches)</label>
                      <span className="text-black font-semibold tabular-nums">{widthIn} in</span>
                    </div>
                    <input
                      id="est-width"
                      type="range"
                      min={1}
                      max={14}
                      step={0.5}
                      value={widthIn}
                      onChange={(e) => setWidthIn(parseFloat(e.target.value))}
                      className="w-full accent-[#E11D48] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-black mb-2">
                      <label htmlFor="est-height">Height (inches)</label>
                      <span className="text-black font-semibold tabular-nums">{heightIn} in</span>
                    </div>
                    <input
                      id="est-height"
                      type="range"
                      min={1}
                      max={16}
                      step={0.5}
                      value={heightIn}
                      onChange={(e) => setHeightIn(parseFloat(e.target.value))}
                      className="w-full accent-[#E11D48] cursor-pointer"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-black/15">
                  <div>
                    <p className="text-xs text-black">
                      Estimated Coverage: <span className="text-black font-semibold tabular-nums">{areaSqIn} sq. in.</span>
                    </p>
                    <p className="text-2xl font-semibold text-[#E11D48] tabular-nums mt-0.5">
                      {STUDIO_CONFIG.pricing.currency}
                      {estimatedPrice.toLocaleString('en-IN')}
                      {regularPrice > estimatedPrice && (
                        <span className="text-sm font-normal text-black line-through ml-2 opacity-50">
                          {STUDIO_CONFIG.pricing.currency}
                          {regularPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleUseEstimate}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                  >
                    <span>Book This Size</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Weekly Studio Hours */}
          <div className="lg:col-span-5 bg-white border border-black/15 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-black font-semibold mb-2">
                Studio Schedule
              </p>
              <h2 className="font-display text-3xl font-semibold text-black tracking-tight mb-6">
                Opening Hours
              </h2>

              <dl className="divide-y divide-black/15 border-y border-black/15">
                {STUDIO_CONFIG.hours.map((row) => {
                  const isToday = row.day === todayName;
                  return (
                    <div
                      key={row.day}
                      className="py-3 flex items-center justify-between gap-4 text-sm"
                    >
                      <dt className={isToday ? 'font-semibold text-black' : 'text-black'}>
                        {row.day}
                        {isToday && (
                          <span className="ml-2 text-xs font-semibold text-[#E11D48]">· Today</span>
                        )}
                      </dt>
                      <dd
                        className={`tabular-nums ${
                          isToday ? 'font-semibold text-black' : 'text-black'
                        }`}
                      >
                        {row.hours}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <p className="mt-6 text-xs text-black leading-relaxed">
              Walk-in consultations are welcome between 11:00 AM and 6:00 PM. Dedicated custom
              tattoo sessions are reserved by appointment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
