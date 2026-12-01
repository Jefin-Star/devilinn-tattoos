export interface ArtistProfile {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  bio: string;
  image?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  style: 'Blackwork' | 'Micro-Realism' | 'Sacred Geometry';
  artist: string;
  placement: string;
  dimensions: string;
  sessionTime: string;
  description: string;
  image?: string;
  flashVariant?: 'serpent' | 'mandala';
  featured?: boolean;
}

export interface StudioHour {
  day: string;
  hours: string;
}

/**
 * CENTRALIZED STUDIO CONFIGURATION
 * Update pricing, opening hours, contact details, or artist profiles here.
 */
export const STUDIO_CONFIG = {
  brandName: 'DEVILINN TATTOOS',
  tagline: 'Bespoke Ink. Surgical Precision. Built to Endure.',
  subTagline:
    'A private, appointment-driven tattoo studio crafting custom blackwork, micro-realism, sacred geometry, and neo-traditional pieces designed exclusively for your anatomy.',
  logoPath: '/assets/aistudio/1000001049.jpg_112a7cb0.jpeg',
  heroImage: '/src/assets/images/hero_tattoo_studio_1796127873416.jpg',

  /**
   * PRICING CONFIGURATION (Easy to update)
   */
  pricing: {
    currency: '₹',
    currencyLabel: 'INR',
    regularPerSqInch: 500,
    offerPerSqInch: 375,
    minimumCharge: 1000,
    minimumCoverageSqIn: 3,
    offerHeadline: 'Special Studio Offer',
    offerSummary:
      'Get custom tattoos for just 375 rupees per square inch, marked down from the regular price of 500 rupees, with a minimum charge of 1,000 rupees covering the first 3 square inches. We also specialize in completely custom designs tailored to your needs, with personalized pricing provided for each unique piece.',
  },

  /**
   * STUDIO HOURS (Monday - Sunday)
   */
  hours: [
    {day: 'Monday', hours: '11:00 AM – 7:00 PM'},
    {day: 'Tuesday', hours: '11:00 AM – 7:00 PM'},
    {day: 'Wednesday', hours: '11:00 AM – 7:00 PM'},
    {day: 'Thursday', hours: '11:00 AM – 7:00 PM'},
    {day: 'Friday', hours: '11:00 AM – 7:00 PM'},
    {day: 'Saturday', hours: '11:00 AM – 7:00 PM'},
    {day: 'Sunday', hours: '11:00 AM – 7:00 PM'},
  ] as StudioHour[],

  /**
   * CONTACT DETAILS (Editable placeholders / live studio contacts)
   */
  contact: {
    whatsappRaw: '7012246533',
    whatsappCountryCode: '91',
    whatsappDisplay: '+91 70122 46533',
    email: 'akshaydev936.ad@gmail.com',
    instagramUrl:
      'https://www.instagram.com/devilinntattoos/?utm_source=ig_web_button_share_sheet&igshid=OGQ5ZDc2ODk2ZA==',
    instagramHandle: '@devilinntattoos',
    addressLabel: 'Devilinn Tattoos Studio, Ernakulam District, Kerala',
    mapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.9259389587496!2d76.5045166!3d10.180308100000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b07fd84f5492afd%3A0x25ce23bb231cc4ee!2sDevilinn%20Tattoos!5e1!3m2!1sen!2sin!4v1796110487654!5m2!1sen!2sin',
    mapsDirectUrl: 'https://maps.google.com/?q=Devilinn+Tattoos+10.1803081,76.5045166',
  },

  safetyStandards: [
    {
      index: '01.',
      title: 'Single-Use Sealed Needles & Cartridges',
      detail:
        'Every cartridge needle, grip cover, and ink cap is unsealed in front of you prior to your session and disposed of in certified medical sharps containers.',
    },
    {
      index: '02.',
      title: 'Hospital-Grade Autoclave & Surface Barriers',
      detail:
        'Workstations, armrests, and power supplies are wrapped in fresh barrier film between appointments and disinfected with EPA-registered hospital virucides.',
    },
    {
      index: '03.',
      title: 'Archival Vegan-Friendly Pigments',
      detail:
        'We ink exclusively with batch-tested, EU-REACH compliant black and color pigments engineered to settle crisp and hold contrast for decades.',
    },
  ],

  artists: [
    {
      id: 'akshay-dev',
      name: 'Akshay Dev',
      role: 'Founder & Lead Tattoo Artist',
      specialty: 'Blackwork · Micro-Realism · Custom Sleeves',
      experience: '8+ Years Studio Practice',
      bio: 'Known for high-contrast anatomical flow, sharp single-needle shading, and custom freehand compositions built to age cleanly on skin.',
      image: '/src/assets/images/artist_portrait_akshay_1796127875855.jpg',
    },
  ] as ArtistProfile[],

  portfolio: [
    {
      id: 'lunar-wolf-dagger',
      title: 'Lunar Wolf & Alpine Dagger',
      style: 'Blackwork',
      artist: 'Akshay Dev',
      placement: 'Inner Forearm',
      dimensions: '8 × 3.5 in (28 sq. in.)',
      sessionTime: '4.5 Hours',
      description:
        'Fine-line blackwork composition pairing triple moon phases, pine mountain peaks, a detailed wolf portrait, and a geometric compass dagger.',
      image: '/assets/aistudio/2b889cf8-b9fd-4920-b3c2-ac8d72db85a7_7a6f019f.jpg',
      featured: true,
    },
    {
      id: 'crown-of-thorns',
      title: 'Crown of Thorns & Calvary',
      style: 'Micro-Realism',
      artist: 'Akshay Dev',
      placement: 'Full Inner Forearm',
      dimensions: '9.5 × 4 in (38 sq. in.)',
      sessionTime: '6 Hours',
      description:
        'High-contrast black-and-grey realism portrait featuring the crown of thorns above a draped Calvary cross and radiating light rays.',
      image: '/assets/aistudio/96243e5c-0068-4257-a290-0487f5ac05a2_a8236b88.jpg',
      featured: true,
    },
    {
      id: 'cast-shadow-anchor',
      title: 'Cast-Shadow Maritime Anchor',
      style: 'Blackwork',
      artist: 'Akshay Dev',
      placement: 'Outer Forearm',
      dimensions: '4.5 × 3 in (13.5 sq. in.)',
      sessionTime: '2.5 Hours',
      description:
        'Crisp dimensional blackwork anchor featuring metallic highlights and an offset drop shadow engineered for 3D depth on skin.',
      image: '/assets/aistudio/677210e4-ee2d-4388-88b6-e31750c96832_a9783b2b.jpg',
    },
    {
      id: 'solar-tribal-elbow',
      title: 'Solar Ornamental Elbow Mandala',
      style: 'Sacred Geometry',
      artist: 'Akshay Dev',
      placement: 'Elbow & Upper Forearm',
      dimensions: '8 × 6 in (48 sq. in.)',
      sessionTime: '5 Hours',
      description:
        'Bold symmetrical tribal-geometric cuff centered over the elbow joint with crisp negative-space linework and solid black fill.',
      image: '/assets/aistudio/7394f41a-07a1-4667-b954-e6eb01094034_6aa18b9a.jpg',
    },
    {
      id: 'apex-tiger-foliage',
      title: 'Apex Tiger & Jungle Foliage',
      style: 'Micro-Realism',
      artist: 'Akshay Dev',
      placement: 'Inner Forearm',
      dimensions: '9 × 4.5 in (40.5 sq. in.)',
      sessionTime: '6.5 Hours',
      description:
        'Detailed black-and-grey wildlife realism capturing a snarling Bengal tiger framed by layered palm leaves and razor-sharp whisker highlights.',
      image: '/assets/aistudio/80147ba6-1b45-4871-ba1f-6e5e6e7e5894_e1832a5b.jpg',
    },
    {
      id: 'hammerhead-reef-trio',
      title: 'Hammerhead & Reef Shark Trio',
      style: 'Micro-Realism',
      artist: 'Akshay Dev',
      placement: 'Upper Chest & Collarbone',
      dimensions: '6 × 4 in (24 sq. in.)',
      sessionTime: '3.5 Hours',
      description:
        'Three-dimensional micro-realism sharks gliding across the collarbone with soft beneath-surface cast shadows creating a floating illusion.',
      image: '/assets/aistudio/ca9c5116-36a0-4f17-b3ea-2f2b8b12e1a1_8e99c7ad.jpg',
    },
  ] as PortfolioItem[],
};

export function calculateEstimatedPrice(areaSqIn: number): number {
  const {offerPerSqInch, minimumCharge, minimumCoverageSqIn} = STUDIO_CONFIG.pricing;
  if (areaSqIn <= minimumCoverageSqIn) {
    return minimumCharge;
  }
  return Math.round(areaSqIn * offerPerSqInch);
}
