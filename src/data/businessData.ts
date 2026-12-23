import galleryAlison from '../assets/Gallery/alison.webp';
import galleryFb1 from '../assets/Gallery/FB_IMG_1796936747948.jpg';
import galleryFb2 from '../assets/Gallery/FB_IMG_1796936764254.jpg';
import galleryFb3 from '../assets/Gallery/FB_IMG_1796936780992.jpg';
import galleryFb4 from '../assets/Gallery/FB_IMG_1796936803888.jpg';
import galleryFb5 from '../assets/Gallery/FB_IMG_1796936812756.jpg';
import galleryFb6 from '../assets/Gallery/FB_IMG_1796936819129.jpg';
import galleryShot1 from '../assets/Gallery/Screenshot_20261211-021135.png';
import galleryShot2 from '../assets/Gallery/Screenshot_20261211-021151.png';
import galleryShot3 from '../assets/Gallery/Screenshot_20261211-022930.png';
import galleryShot4 from '../assets/Gallery/Screenshot_20261211-023050.png';
import galleryShot5 from '../assets/Gallery/Screenshot_20261211-023203.png';
import ownerShahzaib from '../assets/Owners/SHAHZAIB_BARCHA.png';
import ownerShahFarman from '../assets/Owners/Shah_Farman.jpg';
import showerCabinImage from '../assets/images/Shower_cabin.jpg';
import heroImage from '../assets/images/hero_glass_storefront_1796933790380.jpg';
import aboutWorkshopImage from '../assets/images/Aboutussection.png';
import commercialShopfrontImage from '../assets/images/service_commercial_shopfront_1796933790900.jpg';
import aluminumWindowsImage from '../assets/images/service_aluminum_windows_1796933790961.jpg';
import customFabricationImage from '../assets/images/service_custom_fabrication_1796933791648.jpg';

export interface BranchLocation {
  id: 'danyore' | 'n35';
  label: string;
  businessName: string;
  areaTitle: string;
  address: string;
  plusCode?: string;
  displayPhone: string;
  whatsappNumber: string;
  mapEmbedUrl: string;
  directionsUrl: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  image: string;
  imageAlt: string;
  features: string[];
  summary: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ProjectSlot {
  id: string;
  slotCode: string;
  title: string;
  /**
   * Replace with an actual image URL or local imported asset when ready;
   * leave undefined to display the clean placeholder frame.
   */
  imageUrl?: string;
}

export interface OwnerSlot {
  id: string;
  name: string;
  /**
   * Replace with an actual portrait photo URL or local imported asset when ready.
   */
  imageUrl?: string;
}

export const PRIMARY_PHONE_DISPLAY = '+923700649277';
export const PRIMARY_WHATSAPP_NUMBER = '923700649277';

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/barcha_glass_house?evlk=MWJub25tdGppZ3RpeQ==',
  instagramHandle: '@barcha_glass_house',
  facebook: 'https://www.facebook.com/share/1bw1P2jnM3/',
};

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Barcha Glass & Aluminum Works, I would like to inquire about your services.';

export function buildWhatsAppUrl(
  whatsappNumber: string = PRIMARY_WHATSAPP_NUMBER,
  message: string = DEFAULT_WHATSAPP_MESSAGE,
): string {
  const cleanDigits = whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export const BRANCH_LOCATIONS: BranchLocation[] = [
  {
    id: 'danyore',
    label: 'Danyore Branch',
    businessName: 'Barcha Glass & Aluminum Works',
    areaTitle: 'Main Outlet',
    address: 'Main Chowk Danyore, Gilgit',
    plusCode: 'W9CH+CFP, Danyor',
    displayPhone: '+923149564083',
    whatsappNumber: '923149564083',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=W9CH%2BCFP%20Barcha%20Glass%20House%2C%20Danyor&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl: 'https://maps.app.goo.gl/mzdGd7QgwjKYk1RW8?g_st=ac',
  },
  {
    id: 'n35',
    label: 'N-35 Gilgit Branch',
    businessName: 'Bercha Glass House and Aluminum Works',
    areaTitle: 'Factory and Outlet',
    address: 'N-35, Gilgit, Pakistan',
    displayPhone: PRIMARY_PHONE_DISPLAY,
    whatsappNumber: PRIMARY_WHATSAPP_NUMBER,
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Bercha+Glass+House+and+Aluminum+Works+N-35+Gilgit+Pakistan&t=&z=14&ie=UTF8&iwloc=&output=embed',
    directionsUrl: 'https://maps.app.goo.gl/wSmWk3Z9cdhE2t5U9',
  },
];

export const HERO_IMAGE = heroImage;
export const ABOUT_IMAGE = aboutWorkshopImage;

export const ABOUT_APPROACH_STEPS: string[] = [
  'We listen to your needs and understand your space.',
  'We measure carefully and plan the right solution.',
  'We recommend strong, suitable glass and aluminum.',
  'We cut and prepare every piece with care.',
  'We install, check, and finish the work properly.',
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Commercial Glass Shopfronts',
    image: commercialShopfrontImage,
    imageAlt: 'Commercial glass shopfront with 12mm tempered glass and automatic sliding doors',
    summary:
      'Strong, clean glass shopfronts and entrances for stores, offices, and commercial buildings.',
    features: [
      '12mm tempered glass shopfronts.',
      'Commercial entrances.',
      'Automatic sensor glass doors.',
      'Glass partitions and storefront installations.',
    ],
  },
  {
    number: '02',
    title: 'Aluminum Windows & Doors',
    image: aluminumWindowsImage,
    imageAlt: 'Sliding aluminum windows and hinged doors with wood-grain and dark aluminum finishes',
    summary:
      'Durable aluminum windows and doors made for homes, offices, shops, and mountain weather.',
    features: [
      'Sliding aluminum windows.',
      'Fixed glass panels.',
      'Hinged aluminum doors.',
      'Wood-grain finish aluminum frames.',
      'Motorized rolling shutters.',
    ],
  },
  {
    number: '03',
    title: 'Shower Cabins',
    image: showerCabinImage,
    imageAlt: 'Custom glass shower cabin enclosure with polished hardware',
    summary:
      'Neat glass shower cabins made to fit your bathroom with safe glass and quality hardware.',
    features: [
      'Double-glazed glass.',
      'Laminated safety glass.',
      'Bent and curved glass.',
      'Metal-coated glass.',
      'Heat and sound insulation solutions.',
    ],
  },
  {
    number: '04',
    title: 'Custom Glass Fabrication',
    image: customFabricationImage,
    imageAlt: 'Beveled tempered glass edge, aluminum profile joinery, and stainless glass hardware',
    summary:
      'Custom glass cutting, shaping, and fitting for homes, shops, offices, and special projects.',
    features: [
      'Glass cutting.',
      'Custom measurements.',
      'Glass fitting.',
      'Specialized glass installations.',
    ],
  },
];

export const WORKFLOW_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation',
    description: 'We discuss your needs, budget, and the best option for your space.',
  },
  {
    number: '02',
    title: 'Measurement & Planning',
    description: 'We take clear measurements and prepare a simple work plan.',
  },
  {
    number: '03',
    title: 'Fabrication',
    description: 'We cut, prepare, and assemble the glass and aluminum parts.',
  },
  {
    number: '04',
    title: 'Installation',
    description: 'We install the work carefully and leave the site clean and ready.',
  },
];

export const PROJECT_SLOTS: ProjectSlot[] = [
  {
    id: 'project-01',
    slotCode: 'IG-01',
    title: 'Alison Energy commercial sliding glass storefront installation in Gilgit-Baltistan',
    imageUrl: galleryAlison,
  },
  {
    id: 'project-02',
    slotCode: 'IG-02',
    title: 'WAS Mobile commercial 12mm tempered glass shopfront installation',
    imageUrl: galleryFb1,
  },
  {
    id: 'project-03',
    slotCode: 'IG-03',
    title: 'Hospital emergency entrance with wood-grain aluminum and glass double doors',
    imageUrl: galleryFb2,
  },
  {
    id: 'project-04',
    slotCode: 'IG-04',
    title: 'Multi-story commercial building with aluminum windows and green tinted architectural glass',
    imageUrl: galleryFb3,
  },
  {
    id: 'project-05',
    slotCode: 'IG-05',
    title: 'Three-story commercial complex fitted with dark aluminum frames and reflective glass panels',
    imageUrl: galleryFb4,
  },
  {
    id: 'project-06',
    slotCode: 'IG-06',
    title: 'Custom frameless tempered glass interior partition and door enclosure',
    imageUrl: galleryFb5,
  },
  {
    id: 'project-07',
    slotCode: 'IG-07',
    title: 'Panoramic frameless commercial window glass installation overlooking Gilgit',
    imageUrl: galleryFb6,
  },
  {
    id: 'project-08',
    slotCode: 'IG-08',
    title: 'Architectural glass sheets loaded on steel transport rack for delivery',
    imageUrl: galleryShot1,
  },
  {
    id: 'project-09',
    slotCode: 'IG-09',
    title: 'Barcha Glass and Aluminum Works fabrication yard and delivery vehicles',
    imageUrl: galleryShot2,
  },
  {
    id: 'project-10',
    slotCode: 'IG-10',
    title: 'Custom geometric aluminum window frames installed in sandstone-clad building',
    imageUrl: galleryShot3,
  },
  {
    id: 'project-11',
    slotCode: 'IG-11',
    title: 'IDC diagnostic center commercial glass storefront and aluminum entrance',
    imageUrl: galleryShot4,
  },
  {
    id: 'project-12',
    slotCode: 'IG-12',
    title: 'Multi-story Ramada hotel facade with custom aluminum windows and architectural glass',
    imageUrl: galleryShot5,
  },
];

export const OWNER_SLOTS: OwnerSlot[] = [
  {
    id: 'owner-01',
    name: 'Shah Farman',
    imageUrl: ownerShahFarman,
  },
  {
    id: 'owner-02',
    name: 'Shahzaib Barcha',
    imageUrl: ownerShahzaib,
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Complete glass and aluminum work',
    description:
      'Shopfronts, windows, doors, partitions, shower cabins, and custom glass work in one place.',
    iconName: 'layers' as const,
  },
  {
    title: 'Made to fit your space',
    description:
      'We measure on site and cut each piece to the right size for a clean, secure fit.',
    iconName: 'ruler' as const,
  },
  {
    title: 'For homes and businesses',
    description:
      'We serve homes, shops, offices, hotels, clinics, and commercial buildings.',
    iconName: 'building' as const,
  },
  {
    title: 'Quality material choices',
    description:
      'Choose from tempered, laminated, double-glazed, curved, coated, and wood-grain finishes.',
    iconName: 'sliders' as const,
  },
  {
    title: 'Careful installation',
    description:
      'We manage the full job from consultation and cutting to fitting and final checks.',
    iconName: 'wrench' as const,
  },
  {
    title: 'Serving Gilgit-Baltistan',
    description:
      'Visit our Main Outlet in Danyore or our Factory and Outlet on N-35, Gilgit.',
    iconName: 'mapPin' as const,
  },
];

export const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Projects', href: '#projects'},
  {label: 'Team', href: '#team'},
  {label: 'Locations', href: '#locations'},
  {label: 'Contact', href: '#contact'},
];
