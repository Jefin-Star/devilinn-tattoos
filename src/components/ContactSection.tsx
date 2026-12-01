import {Check, Copy, ExternalLink, Instagram, Mail, MapPin, MessageCircle} from 'lucide-react';
import {useState} from 'react';
import {STUDIO_CONFIG} from '../data/studioConfig';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard fallback ignored cleanly in restricted environments
    }
  };

  const whatsappHref = `https://wa.me/${STUDIO_CONFIG.contact.whatsappCountryCode}${STUDIO_CONFIG.contact.whatsappRaw}`;

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-black font-semibold mb-2">
            Contact Us
          </p>
          <h2
            className="font-display text-3xl sm:text-5xl font-semibold text-black tracking-tight mb-4"
            style={{textWrap: 'balance'}}
          >
            Visit the Studio or Connect Directly
          </h2>
          <p className="text-black leading-relaxed">
            Reach out via WhatsApp for quick quotes, send reference artwork by email, or explore
            recent healed tattoos on Instagram.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Channels Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {/* WhatsApp */}
            <div className="bg-white border border-black/15 rounded-xl p-6 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-black mb-1 flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5 text-[#E11D48]" />
                  <span>WhatsApp</span>
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-black hover:text-[#E11D48] transition-colors tabular-nums block"
                >
                  {STUDIO_CONFIG.contact.whatsappDisplay}
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-black hover:text-[#E11D48] underline underline-offset-4"
                >
                  <span>Message on WhatsApp</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(STUDIO_CONFIG.contact.whatsappRaw, 'phone')}
                aria-label="Copy WhatsApp number"
                className="p-2.5 text-black hover:text-[#E11D48] bg-white hover:bg-zinc-100 border border-black/20 rounded-md transition-colors shrink-0"
              >
                {copiedField === 'phone' ? (
                  <Check className="w-4 h-4 text-emerald-700" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Email */}
            <div className="bg-white border border-black/15 rounded-xl p-6 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-black mb-1 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#E11D48]" />
                  <span>Email</span>
                </p>
                <a
                  href={`mailto:${STUDIO_CONFIG.contact.email}`}
                  className="text-base sm:text-lg font-semibold text-black hover:text-[#E11D48] transition-colors break-all block"
                >
                  {STUDIO_CONFIG.contact.email}
                </a>
                <a
                  href={`mailto:${STUDIO_CONFIG.contact.email}`}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-black hover:text-[#E11D48] underline underline-offset-4"
                >
                  <span>Send Email</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(STUDIO_CONFIG.contact.email, 'email')}
                aria-label="Copy email address"
                className="p-2.5 text-black hover:text-[#E11D48] bg-white hover:bg-zinc-100 border border-black/20 rounded-md transition-colors shrink-0"
              >
                {copiedField === 'email' ? (
                  <Check className="w-4 h-4 text-emerald-700" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Instagram */}
            <div className="bg-white border border-black/15 rounded-xl p-6">
              <p className="text-xs font-medium text-black mb-1 flex items-center gap-1.5">
                <Instagram className="w-3.5 h-3.5 text-[#E11D48]" />
                <span>Instagram</span>
              </p>
              <a
                href={STUDIO_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-black hover:text-[#E11D48] transition-colors block"
              >
                {STUDIO_CONFIG.contact.instagramHandle}
              </a>
              <a
                href={STUDIO_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-black hover:text-[#E11D48] underline underline-offset-4"
              >
                <span>Follow on Instagram</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Studio Location Summary */}
            <div className="bg-white border border-black/15 rounded-xl p-6">
              <p className="text-xs font-medium text-black mb-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#E11D48]" />
                <span>Studio Address</span>
              </p>
              <p className="text-base font-medium text-black mb-2">
                {STUDIO_CONFIG.contact.addressLabel}
              </p>
              <a
                href={STUDIO_CONFIG.contact.mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-black hover:text-[#E11D48] underline underline-offset-4"
              >
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-7 bg-white border border-black/15 rounded-xl overflow-hidden min-h-[380px] flex flex-col">
            <iframe
              title="DEVILINN TATTOOS Studio Location Map"
              src={STUDIO_CONFIG.contact.mapsEmbedUrl}
              className="w-full h-full min-h-[420px] border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
