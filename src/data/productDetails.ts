import { Product, ProductGalleryImage, ProductReview } from '../types/store';

export interface ProductExtendedDetails {
  gallery: ProductGalleryImage[];
  highlights: string[];
  inTheBox: string[];
  variants: { label: string; options: string[] };
  warrantyText: string;
}

const PRODUCT_GALLERIES: Record<number, ProductGalleryImage[]> = {
  1: [
    {
      url: '/src/assets/images/product_anc_headphones_1797072122385.jpg',
      label: 'Front Studio View',
    },
    {
      url: '/src/assets/images/angle_headphones_side_1797083410560.jpg',
      label: 'Side Profile & Cushion',
    },
    {
      url: '/src/assets/images/angle_headphones_detail_1797083411554.jpg',
      label: 'Control Dial Close-Up',
    },
    {
      url: '/src/assets/images/angle_headphones_case_1797083411955.jpg',
      label: 'Travel Case & Cable',
    },
  ],
  10: [
    {
      url: '/src/assets/images/product_running_sneakers_1797081775109.jpg',
      label: 'Three-Quarter Profile',
    },
    {
      url: '/src/assets/images/angle_sneakers_profile_1797083412470.jpg',
      label: 'Top & Outsole Tread',
    },
    {
      url: '/src/assets/images/product_running_sneakers_1797081775109.jpg',
      label: '3D Knit Upper Detail',
      cropClass: 'scale-[1.45] object-[55%_40%]',
    },
    {
      url: '/src/assets/images/product_running_sneakers_1797081775109.jpg',
      label: 'Nitrogen Midsole Detail',
      cropClass: 'scale-[1.45] object-[30%_75%]',
    },
  ],
  16: [
    {
      url: '/src/assets/images/product_modern_sofa_1797082446966.jpg',
      label: 'Full Living Room View',
    },
    {
      url: '/src/assets/images/angle_sofa_detail_1797083412949.jpg',
      label: 'Armrest & Oak Joinery',
    },
    {
      url: '/src/assets/images/product_modern_sofa_1797082446966.jpg',
      label: 'Cushion & Piping Detail',
      cropClass: 'scale-[1.4] object-[45%_55%]',
    },
    {
      url: '/src/assets/images/angle_sofa_detail_1797083412949.jpg',
      label: 'Stain-Guard Linen Texture',
      cropClass: 'scale-[1.5] object-[60%_45%]',
    },
  ],
  20: [
    {
      url: '/src/assets/images/product_gaming_laptop_1797082447396.jpg',
      label: 'Open Display View',
    },
    {
      url: '/src/assets/images/angle_laptop_ports_1797083412148.jpg',
      label: 'Side I/O & Cooling Ports',
    },
    {
      url: '/src/assets/images/angle_laptop_ports_1797083412148.jpg',
      label: 'RGB Deck & CNC Hinge',
      cropClass: 'scale-[1.42] object-[40%_60%]',
    },
    {
      url: '/src/assets/images/product_gaming_laptop_1797082447396.jpg',
      label: '240Hz QHD+ Panel View',
      cropClass: 'scale-[1.35] object-[35%_35%]',
    },
  ],
};

export function getProductExtendedDetails(product: Product): ProductExtendedDetails {
  const customGallery = PRODUCT_GALLERIES[product.id];
  const gallery: ProductGalleryImage[] = customGallery || [
    {
      url: product.imageUrl,
      label: 'Front Studio View',
    },
    {
      url: product.imageUrl,
      label: 'Angled Perspective',
      cropClass: 'scale-[1.18] object-[65%_45%]',
    },
    {
      url: product.imageUrl,
      label: 'Craft & Finish Macro',
      cropClass: 'scale-[1.45] object-[38%_35%]',
    },
    {
      url: product.imageUrl,
      label: 'Hardware & Base Detail',
      cropClass: 'scale-[1.38] object-[55%_72%]',
    },
  ];

  switch (product.category) {
    case 'electronics':
      return {
        gallery,
        highlights: [
          'Studio-calibrated acoustic or visual tuning tested for everyday reliability',
          'Seamless multi-device wireless pairing with low-latency USB-C connectivity',
          'Anodized metal and high-density polymer enclosure engineered for daily wear',
          'BIS certified India power adapter compatibility with surge protection',
        ],
        inTheBox: [
          product.name,
          'Braided USB-C Power / Data Cable',
          'Quick Start & Calibration Guide',
          '2-Year India Manufacturer Warranty Card',
        ],
        variants: {
          label: 'Finish',
          options: ['Matte Obsidian', 'Brushed Slate', 'Titanium Silver'],
        },
        warrantyText: '2 Years Official HAROBA India Manufacturer Warranty + 7-Day Replacement',
      };
    case 'laptops':
      return {
        gallery,
        highlights: [
          'Pre-installed Windows 11 / Pro productivity suite with lifetime firmware updates',
          'Factory color-calibrated anti-reflective display for long coding and editing sessions',
          'Whisper-quiet thermal architecture designed for sustained full-load performance',
          'Fast USB-C PD charging reaches 50% capacity in under 30 minutes',
        ],
        inTheBox: [
          product.name,
          'Compact GaN Fast Power Adapter (BIS Certified)',
          'Braided 2m Power Cord',
          'Microfiber Display Sleeve & Warranty Booklet',
        ],
        variants: {
          label: 'Configuration',
          options: ['Standard Config (In Stock)', 'Pro Creator Bundle (+Bag)'],
        },
        warrantyText: '2 Years On-Site India Hardware Warranty + Dedicated Tech Support',
      };
    case 'mobile-phones':
      return {
        gallery,
        highlights: [
          'Supports all major Indian 5G bands (Jio, Airtel, Vi) with Dual SIM + eSIM',
          'High-refresh LTPO OLED display with peak outdoor sunlight visibility',
          'Multi-layer graphite vapor chamber cooling for lag-free gaming & 4K capture',
          'Guaranteed 4 years of major OS updates and 5 years of security patches',
        ],
        inTheBox: [
          product.name,
          'Fast Charge USB-C to USB-C Cable',
          'Protective Matte Case & SIM Ejector Pin',
          '1-Year Comprehensive India Warranty',
        ],
        variants: {
          label: 'Colorway',
          options: ['Natural Titanium', 'Graphite Black', 'Deep Cobalt'],
        },
        warrantyText: '1 Year Official India Brand Warranty + 7-Day Easy Replacement',
      };
    case 'home-appliances':
      return {
        gallery,
        highlights: [
          'Seasoned kiln-dried hardwood and commercial-grade upholstery built for Indian homes',
          'Complimentary scheduled delivery and room-of-choice placement across major cities',
          'Zero-VOC water-resistant surface finish wipes clean with a damp microfiber cloth',
          'Reinforced structural joinery tested for high daily household durability',
        ],
        inTheBox: [
          product.name,
          'Precision Assembly Hardware Kit',
          'Care & Surface Maintenance Guide',
          'Official Structural Warranty Certificate',
        ],
        variants: {
          label: 'Finish / Shade',
          options: ['Natural Oak / Slate', 'Warm Walnut / Charcoal'],
        },
        warrantyText: 'Up to 5 Years Structural Warranty + Complimentary Setup Support',
      };
    case 'fashion':
      return {
        gallery,
        highlights: [
          'Breathable all-season materials engineered for warm commutes and travel',
          'Reinforced double-stitched stress seams for long-lasting silhouette retention',
          'Ergonomic fit tested across everyday walking, cycling, and cabin travel',
          'Easy 7-day doorstep size exchange or instant refund guarantee',
        ],
        inTheBox: [
          product.name,
          'Breathable Dust Storage Bag / Care Tag',
          'Authenticity & Size Exchange Card',
        ],
        variants: {
          label: 'Size',
          options: product.slug.includes('runners')
            ? ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11']
            : product.slug.includes('bag')
            ? ['Standard 38L Carry-On']
            : ['S', 'M', 'L', 'XL'],
        },
        warrantyText: '1 Year Stitching & Hardware Guarantee + 7-Day Free Exchange',
      };
    default:
      return {
        gallery,
        highlights: [
          'Precision-milled anodized aluminum and weather-sealed ballistic materials',
          'Universal compatibility with leading laptops, smartphones, and audio gear',
          'Compact travel-ready footprint designed for daily work commutes',
          'Backed by responsive India customer support and easy returns',
        ],
        inTheBox: [
          product.name,
          'Braided Accessory Cable / Travel Pouch',
          '2-Year Warranty Card',
        ],
        variants: {
          label: 'Color',
          options: ['Stealth Charcoal', 'Brushed Titanium'],
        },
        warrantyText: '2 Years Official HAROBA Replacement Warranty',
      };
  }
}

const SPECIFIC_REVIEWS: Record<number, ProductReview[]> = {
  1: [
    {
      id: 'rev-1-1',
      productId: 1,
      author: 'Rohan Deshmukh',
      city: 'Bengaluru',
      rating: 5,
      title: 'Outstanding ANC for flights and busy metro commutes',
      comment:
        'Tested these on a Bengaluru-to-Delhi flight and they cut out cabin drone almost completely. Memory foam earpads stay comfortable even after 4 hours of back-to-back calls, and USB-C audio works cleanly with my laptop.',
      createdAt: '2026-12-04',
      verified: true,
      helpfulCount: 38,
    },
    {
      id: 'rev-1-2',
      productId: 1,
      author: 'Meera Krishnan',
      city: 'Chennai',
      rating: 5,
      title: 'Balanced studio sound and rock-solid 40hr battery',
      comment:
        'I only charge them once a week during daily WFH usage. Multipoint Bluetooth switches smoothly between my phone and ultrabook, and the woven carry case feels super durable.',
      createdAt: '2026-11-28',
      verified: true,
      helpfulCount: 24,
    },
    {
      id: 'rev-1-3',
      productId: 1,
      author: 'Kabir Malhotra',
      city: 'New Delhi',
      rating: 4,
      title: 'Premium metal hinges and crisp vocal clarity',
      comment:
        'Build quality at ₹12,499 punches far above its price bracket. Tactile control dial is way nicer than finicky touch panels when wearing them outdoors.',
      createdAt: '2026-11-19',
      verified: true,
      helpfulCount: 15,
    },
  ],
  10: [
    {
      id: 'rev-10-1',
      productId: 10,
      author: 'Vikramaditya Nair',
      city: 'Kochi',
      rating: 5,
      title: 'Zero break-in time, super airy 3D knit upper',
      comment:
        'Logged 45 km in the first two weeks. The nitrogen foam midsole absorbs concrete impact brilliantly without feeling mushy, and the grip holds steady even on wet roads.',
      createdAt: '2026-12-06',
      verified: true,
      helpfulCount: 29,
    },
    {
      id: 'rev-10-2',
      productId: 10,
      author: 'Ananya Sharma',
      city: 'Pune',
      rating: 5,
      title: 'Stylish enough for office Fridays and long walks',
      comment:
        'True to UK sizing. Looks sleek with chinos and joggers alike, and weighs next to nothing in a cabin bag.',
      createdAt: '2026-11-27',
      verified: true,
      helpfulCount: 18,
    },
  ],
  16: [
    {
      id: 'rev-16-1',
      productId: 16,
      author: 'Siddharth Kapoor',
      city: 'Mumbai',
      rating: 5,
      title: 'Firm supportive cushions and gorgeous solid oak frame',
      comment:
        'Delivery team assembled the legs in 15 minutes and took away all packaging. The slate linen fabric already shrugged off a spilled espresso without leaving a mark.',
      createdAt: '2026-12-02',
      verified: true,
      helpfulCount: 31,
    },
    {
      id: 'rev-16-2',
      productId: 16,
      author: 'Priya Venkatesh',
      city: 'Hyderabad',
      rating: 5,
      title: 'Perfect proportions for a modern apartment',
      comment:
        'Three adults sit comfortably without sinking into the frame. Tailored piping seams give it a custom boutique showroom finish.',
      createdAt: '2026-11-22',
      verified: true,
      helpfulCount: 19,
    },
  ],
  20: [
    {
      id: 'rev-20-1',
      productId: 20,
      author: 'Aditya Kulkarni',
      city: 'Pune',
      rating: 5,
      title: 'Crushes 4K DaVinci Resolve renders and AAA titles',
      comment:
        'The i9 + RTX 4070 combo with 32GB DDR5 handles heavy Unreal Engine builds without thermal throttling. The 240Hz QHD+ screen is razor sharp.',
      createdAt: '2026-12-05',
      verified: true,
      helpfulCount: 27,
    },
    {
      id: 'rev-20-2',
      productId: 20,
      author: 'Neha Agarwal',
      city: 'Gurugram',
      rating: 5,
      title: 'Clean stealth chassis with full port selection',
      comment:
        'Love that it has HDMI 2.1 and multiple Thunderbolt ports without screaming gamer aesthetics in client meetings.',
      createdAt: '2026-11-29',
      verified: true,
      helpfulCount: 14,
    },
  ],
};

export function getInitialReviewsForProduct(product: Product): ProductReview[] {
  if (SPECIFIC_REVIEWS[product.id]) {
    return SPECIFIC_REVIEWS[product.id];
  }

  return [
    {
      id: `rev-${product.id}-1`,
      productId: product.id,
      author: 'Aarav Joshi',
      city: 'Bengaluru',
      rating: 5,
      title: `Exceeds expectations for ${product.categoryName}`,
      comment: `${product.name} arrived securely packed in 2 days with zero damage. Build quality and day-to-day performance match the exact specifications listed.`,
      createdAt: '2026-12-05',
      verified: true,
      helpfulCount: 19,
    },
    {
      id: `rev-${product.id}-2`,
      productId: product.id,
      author: 'Divya Menon',
      city: 'Mumbai',
      rating: 5,
      title: 'Great value at the offered INR price',
      comment: `Checked out smoothly using UPI and received instant confirmation. ${product.shortDescription} Highly recommended for daily use.`,
      createdAt: '2026-11-26',
      verified: true,
      helpfulCount: 12,
    },
    {
      id: `rev-${product.id}-3`,
      productId: product.id,
      author: 'Karthik Subramanian',
      city: 'Hyderabad',
      rating: 4,
      title: 'Solid finish and reliable performance',
      comment: `Been using the ${product.name} for three weeks now. Packaging, finish, and overall usability are top-notch for the price.`,
      createdAt: '2026-11-15',
      verified: true,
      helpfulCount: 8,
    },
  ];
}
