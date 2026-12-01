import {AlertCircle, CheckCircle2, ImagePlus, MessageCircle, Trash2, Upload} from 'lucide-react';
import {ChangeEvent, DragEvent, FormEvent, useEffect, useRef, useState} from 'react';
import {STUDIO_CONFIG} from '../data/studioConfig';

interface BookingFormProps {
  preselectedArtist: string;
  prefilledIdea: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  tattooIdeaSize: string;
  placement: string;
  preferredArtist: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  tattooIdeaSize?: string;
  placement?: string;
}

const PLACEMENT_OPTIONS = [
  'Forearm',
  'Upper Arm / Bicep',
  'Full Sleeve',
  'Shoulder / Deltoid',
  'Chest / Sternum',
  'Upper Back / Spine',
  'Calf / Lower Leg',
  'Thigh',
  'Ribs / Torso',
  'Wrist / Ankle',
  'Other (specify in idea)',
];

export function BookingForm({preselectedArtist, prefilledIdea}: BookingFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    tattooIdeaSize: '',
    placement: 'Forearm',
    preferredArtist: 'Any Available Artist',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [referenceFile, setReferenceFile] = useState<File | null>(null);
  const [referencePreview, setReferencePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [submittedData, setSubmittedData] = useState<(FormState & {fileName?: string}) | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (preselectedArtist) {
      setForm((prev) => ({...prev, preferredArtist: preselectedArtist}));
    }
  }, [preselectedArtist]);

  useEffect(() => {
    if (prefilledIdea) {
      setForm((prev) => ({...prev, tattooIdeaSize: prefilledIdea}));
    }
  }, [prefilledIdea]);

  useEffect(() => {
    return () => {
      if (referencePreview) {
        URL.revokeObjectURL(referencePreview);
      }
    };
  }, [referencePreview]);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    if (referencePreview) {
      URL.revokeObjectURL(referencePreview);
    }
    setReferenceFile(file);
    setReferencePreview(URL.createObjectURL(file));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0]);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const clearReferenceFile = () => {
    if (referencePreview) {
      URL.revokeObjectURL(referencePreview);
    }
    setReferenceFile(null);
    setReferencePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{10,14}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.tattooIdeaSize.trim() || form.tattooIdeaSize.trim().length < 6) {
      nextErrors.tattooIdeaSize = 'Describe your tattoo idea and approximate size in inches.';
    }
    if (!form.placement.trim()) {
      nextErrors.placement = 'Select or specify body placement.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmittedData({
      ...form,
      fileName: referenceFile?.name,
    });
  };

  const whatsappHref = submittedData
    ? `https://wa.me/${STUDIO_CONFIG.contact.whatsappCountryCode}${
        STUDIO_CONFIG.contact.whatsappRaw
      }?text=${encodeURIComponent(
        `Hi DEVILINN TATTOOS, I'd like to book a consultation.\n\nName: ${submittedData.fullName}\nPhone: ${submittedData.phone}\nEmail: ${submittedData.email}\nPlacement: ${submittedData.placement}\nPreferred Artist: ${submittedData.preferredArtist}\nIdea & Size: ${submittedData.tattooIdeaSize}${
          submittedData.fileName ? `\nReference Image Attached: ${submittedData.fileName}` : ''
        }`
      )}`
    : '#';

  return (
    <section id="booking" className="py-20 sm:py-28 bg-white border-b border-black/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Consultation Overview */}
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-black font-semibold mb-3">
              Consultation & Booking
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-semibold text-black tracking-tight leading-tight mb-6"
              style={{textWrap: 'balance'}}
            >
              Reserve Your Studio Session
            </h2>
            <p className="text-black leading-relaxed mb-8">
              Share your concept, target dimensions, and placement below. Our team reviews every
              request within 24 hours to confirm design feasibility, pricing, and available time
              slots.
            </p>

            <div className="border-t border-black/15 divide-y divide-black/15 text-sm">
              <div className="py-4 flex justify-between gap-4">
                <span className="text-black">Studio Offer Rate</span>
                <span className="text-[#E11D48] font-semibold tabular-nums">
                  {STUDIO_CONFIG.pricing.currency}
                  {STUDIO_CONFIG.pricing.offerPerSqInch} / sq. in.
                </span>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <span className="text-black">Minimum Session Charge</span>
                <span className="text-black font-semibold tabular-nums">
                  {STUDIO_CONFIG.pricing.currency}
                  {STUDIO_CONFIG.pricing.minimumCharge.toLocaleString('en-IN')} (First{' '}
                  {STUDIO_CONFIG.pricing.minimumCoverageSqIn} sq. in.)
                </span>
              </div>
              <div className="py-4 flex justify-between gap-4">
                <span className="text-black">Operating Hours</span>
                <span className="text-black font-semibold tabular-nums">
                  Daily · 11:00 AM – 7:00 PM
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form */}
          <div className="lg:col-span-7 bg-white border border-black/15 rounded-xl p-6 sm:p-8">
            {submittedData ? (
              <div className="py-6 space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-3xl font-semibold text-black mb-1">
                      Consultation Request Ready
                    </h3>
                    <p className="text-sm text-black">
                      Thank you, <span className="font-semibold text-black">{submittedData.fullName}</span>.
                      Your details have been prepared—tap below to send your inquiry directly to
                      our studio WhatsApp desk for fastest confirmation.
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-black/15 border-y border-black/15 text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-black">Phone</dt>
                    <dd className="text-black font-medium tabular-nums">{submittedData.phone}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-black">Email</dt>
                    <dd className="text-black font-medium">{submittedData.email}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-black">Placement</dt>
                    <dd className="text-black font-medium">{submittedData.placement}</dd>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <dt className="text-black">Preferred Artist</dt>
                    <dd className="text-black font-medium">{submittedData.preferredArtist}</dd>
                  </div>
                  <div className="py-3 flex flex-col gap-1">
                    <dt className="text-black">Tattoo Idea & Size</dt>
                    <dd className="text-black font-medium">{submittedData.tattooIdeaSize}</dd>
                  </div>
                  {submittedData.fileName && (
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-black">Reference Image</dt>
                      <dd className="text-black font-medium truncate max-w-[240px]">
                        {submittedData.fileName}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp Now</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-black bg-white hover:bg-zinc-100 border border-black/25 rounded-md transition-colors whitespace-nowrap"
                  >
                    Edit or Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold text-black mb-2"
                    >
                      Full Name <span className="text-[#E11D48]">*</span>
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({...form, fullName: e.target.value})}
                      placeholder="e.g., Arjun Menon"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-black/20 focus:border-[#E11D48] rounded-md text-black placeholder:text-black/45 focus:outline-none transition-colors"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E11D48] font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold text-black mb-2"
                    >
                      Phone Number <span className="text-[#E11D48]">*</span>
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({...form, phone: e.target.value})}
                      placeholder="e.g., +91 98765 43210"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-black/20 focus:border-[#E11D48] rounded-md text-black placeholder:text-black/45 focus:outline-none transition-colors tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E11D48] font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-xs font-semibold text-black mb-2"
                  >
                    Email Address <span className="text-[#E11D48]">*</span>
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({...form, email: e.target.value})}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-black/20 focus:border-[#E11D48] rounded-md text-black placeholder:text-black/45 focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E11D48] font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Placement */}
                  <div>
                    <label
                      htmlFor="booking-placement"
                      className="block text-xs font-semibold text-black mb-2"
                    >
                      Placement <span className="text-[#E11D48]">*</span>
                    </label>
                    <select
                      id="booking-placement"
                      value={form.placement}
                      onChange={(e) => setForm({...form, placement: e.target.value})}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-black/20 focus:border-[#E11D48] rounded-md text-black focus:outline-none transition-colors"
                    >
                      {PLACEMENT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred Artist */}
                  <div>
                    <label
                      htmlFor="booking-artist"
                      className="block text-xs font-semibold text-black mb-2"
                    >
                      Preferred Artist
                    </label>
                    <select
                      id="booking-artist"
                      value={form.preferredArtist}
                      onChange={(e) => setForm({...form, preferredArtist: e.target.value})}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-black/20 focus:border-[#E11D48] rounded-md text-black focus:outline-none transition-colors"
                    >
                      <option value="Any Available Artist">Any Available Artist</option>
                      {STUDIO_CONFIG.artists.map((artist) => (
                        <option key={artist.id} value={artist.name}>
                          {artist.name} ({artist.specialty.split('·')[0].trim()})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Tattoo Idea & Size */}
                <div>
                  <label
                    htmlFor="booking-idea"
                    className="block text-xs font-semibold text-black mb-2"
                  >
                    Tattoo Idea & Approximate Size <span className="text-[#E11D48]">*</span>
                  </label>
                  <textarea
                    id="booking-idea"
                    rows={4}
                    required
                    value={form.tattooIdeaSize}
                    onChange={(e) => setForm({...form, tattooIdeaSize: e.target.value})}
                    placeholder="Describe your concept, style preference (blackwork, micro-realism, geometry, etc.), and approximate width × height in inches..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-black/20 focus:border-[#E11D48] rounded-md text-black placeholder:text-black/45 focus:outline-none transition-colors resize-y"
                  />
                  {errors.tattooIdeaSize && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E11D48] font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.tattooIdeaSize}</span>
                    </p>
                  )}
                </div>

                {/* Reference Image Upload */}
                <div>
                  <span className="block text-xs font-semibold text-black mb-2">
                    Reference Image Upload (Optional)
                  </span>

                  {referencePreview && referenceFile ? (
                    <div className="flex items-center justify-between gap-4 p-3 bg-white border border-black/20 rounded-md">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={referencePreview}
                          alt="Uploaded tattoo reference preview"
                          className="w-14 h-14 object-cover rounded border border-black/15 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm text-black font-medium truncate">
                            {referenceFile.name}
                          </p>
                          <p className="text-xs text-black tabular-nums">
                            {(referenceFile.size / 1024).toFixed(0)} KB
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={clearReferenceFile}
                        aria-label="Remove reference image"
                        className="p-2 text-black hover:text-[#E11D48] transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          fileInputRef.current?.click();
                        }
                      }}
                      className={`border border-dashed rounded-md p-5 text-center cursor-pointer transition-colors ${
                        isDragging
                          ? 'border-[#E11D48] bg-[#E11D48]/5'
                          : 'border-black/30 hover:border-black bg-white'
                      }`}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                        aria-label="Upload tattoo reference image"
                      />
                      <div className="flex flex-col items-center gap-1.5">
                        {isDragging ? (
                          <Upload className="w-5 h-5 text-[#E11D48]" />
                        ) : (
                          <ImagePlus className="w-5 h-5 text-black" />
                        )}
                        <p className="text-sm text-black">
                          Drop a reference photo here, or{' '}
                          <span className="text-[#E11D48] font-semibold underline underline-offset-2">
                            browse device
                          </span>
                        </p>
                        <p className="text-xs text-black">PNG, JPG, or WEBP up to 10 MB</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-white bg-[#E11D48] hover:bg-[#BE123C] rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                  >
                    Request Consultation
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
