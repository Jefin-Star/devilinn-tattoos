import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {motion} from 'motion/react';
import {useState} from 'react';
import {STUDIO_CONFIG} from '../data/studioConfig';

export function Hero() {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section id="top" className="relative pt-16 bg-white overflow-hidden">
      {/* Main Hero Canvas */}
      <div className="relative min-h-[78vh] lg:min-h-[84vh] flex items-center">
        {/* Background Photography + High-Contrast White Scrim */}
        <div className="absolute inset-0">
          {!heroImgError ? (
            <img
              src={STUDIO_CONFIG.heroImage}
              alt="Interior of DEVILINN TATTOOS studio with custom flash artwork and tattoo artist at work"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="w-full h-full object-cover object-center opacity-40"
            />
          ) : (
            <div className="w-full h-full bg-white" />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/60"
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <motion.div
            initial={{opacity: 0, y: 18}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="max-w-3xl"
          >
            <p className="text-xs sm:text-sm tracking-[0.2em] uppercase text-black mb-4 font-semibold">
              Custom Tattoo Atelier · Open Daily 11 AM – 7 PM
            </p>

            <h1
              className="font-display font-semibold text-black tracking-tight leading-[1.03] mb-6"
              style={{
                fontSize: 'clamp(2.75rem, 5.5vw, 5.25rem)',
                textWrap: 'balance',
              }}
            >
              {STUDIO_CONFIG.brandName}
            </h1>

            <p className="font-display italic text-2xl sm:text-3xl text-black mb-5 leading-snug">
              {STUDIO_CONFIG.tagline}
            </p>

            <p className="text-base sm:text-lg text-black max-w-2xl leading-relaxed mb-9">
              {STUDIO_CONFIG.subTagline}
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#booking"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-black bg-white hover:bg-zinc-100 border border-black/30 hover:border-black rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
              >
                <span>View Portfolio</span>
                <ArrowUpRight className="w-4 h-4 text-black" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width 4-Column Studio Facts Strip */}
      <div className="border-y border-black/15 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/15">
          <div className="py-5 sm:pr-6">
            <p className="text-xs font-medium text-black mb-1">Special Offer Rate</p>
            <p className="text-lg font-semibold text-black tabular-nums">
              <span className="text-[#E11D48]">
                {STUDIO_CONFIG.pricing.currency}
                {STUDIO_CONFIG.pricing.offerPerSqInch}
              </span>{' '}
              / sq. in.{' '}
              <span className="text-sm font-normal text-black line-through ml-1 opacity-60">
                {STUDIO_CONFIG.pricing.currency}
                {STUDIO_CONFIG.pricing.regularPerSqInch}
              </span>
            </p>
          </div>

          <div className="py-5 sm:px-6">
            <p className="text-xs font-medium text-black mb-1">Session Minimum</p>
            <p className="text-lg font-semibold text-black tabular-nums">
              {STUDIO_CONFIG.pricing.currency}
              {STUDIO_CONFIG.pricing.minimumCharge.toLocaleString('en-IN')}{' '}
              <span className="text-sm font-normal text-black">
                (First {STUDIO_CONFIG.pricing.minimumCoverageSqIn} sq. in.)
              </span>
            </p>
          </div>

          <div className="py-5 sm:px-6">
            <p className="text-xs font-medium text-black mb-1">Studio Hours</p>
            <p className="text-lg font-semibold text-black tabular-nums">
              Mon – Sun · 11 AM – 7 PM
            </p>
          </div>

          <div className="py-5 sm:pl-6">
            <p className="text-xs font-medium text-black mb-1">Clinical Safety</p>
            <p className="text-lg font-semibold text-black">100% Single-Use Cartridges</p>
          </div>
        </div>
      </div>
    </section>
  );
}
