import {Instagram, Mail, MessageCircle} from 'lucide-react';
import {useState} from 'react';
import {STUDIO_CONFIG} from '../data/studioConfig';

export function Footer() {
  const [logoError, setLogoError] = useState(false);
  const currentYear = new Date().getFullYear();
  const whatsappHref = `https://wa.me/${STUDIO_CONFIG.contact.whatsappCountryCode}${STUDIO_CONFIG.contact.whatsappRaw}`;

  return (
    <footer className="bg-white border-t border-black/15 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-black/15">
          {/* Brand Crest & Name */}
          <div className="md:col-span-5 flex items-start gap-4">
            {!logoError && (
              <div className="w-16 h-16 rounded-lg border border-black/15 bg-white p-1.5 shrink-0 flex items-center justify-center">
                <img
                  src={STUDIO_CONFIG.logoPath}
                  alt="DEVILINN TATTOOS emblem"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-contain contrast-125 mix-blend-multiply"
                />
              </div>
            )}
            <div>
              <a
                href="#top"
                className="font-display text-2xl font-semibold tracking-tight text-black block"
              >
                {STUDIO_CONFIG.brandName}
              </a>
              <p className="mt-1.5 text-sm text-black max-w-sm leading-relaxed">
                Custom tattoo artistry, clinical hygiene, and timeless ink tailored exclusively for
                you. Open daily 11:00 AM – 7:00 PM.
              </p>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-black mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#about" className="text-black hover:text-[#E11D48] transition-colors">
                  About Our Studio
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-black hover:text-[#E11D48] transition-colors">
                  Pricing & Hours
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-black hover:text-[#E11D48] transition-colors">
                  Artist Portfolio
                </a>
              </li>
              <li>
                <a href="#booking" className="text-black hover:text-[#E11D48] transition-colors">
                  Book Consultation
                </a>
              </li>
              <li>
                <a href="#contact" className="text-black hover:text-[#E11D48] transition-colors">
                  Contact & Location
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Direct Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-black mb-4">
              Connect
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={STUDIO_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-black hover:text-[#E11D48] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#E11D48]" />
                  <span>Instagram ({STUDIO_CONFIG.contact.instagramHandle})</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-black hover:text-[#E11D48] transition-colors tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 text-[#E11D48]" />
                  <span>WhatsApp ({STUDIO_CONFIG.contact.whatsappDisplay})</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${STUDIO_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2.5 text-black hover:text-[#E11D48] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#E11D48]" />
                  <span>{STUDIO_CONFIG.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-black">
          <p>
            © {currentYear} {STUDIO_CONFIG.brandName}. All rights reserved.
          </p>
          <p>18+ Studio · Single-Use Sterile Needles · By Appointment & Walk-In Consultations</p>
        </div>
      </div>
    </footer>
  );
}
