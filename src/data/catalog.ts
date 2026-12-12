import { CategoryInfo, Order, Product } from '../types/store';

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'accessories',
    name: 'Accessories',
    description: 'Backpacks, chargers & smartwatches',
  },
  {
    slug: 'electronics',
    name: 'Electronics',
    description: 'Audio, cameras, keyboards & 4K TVs',
  },
  {
    slug: 'fashion',
    name: 'Fashion',
    description: 'Shoes, bags, outerwear & knitwear',
  },
  {
    slug: 'home-appliances',
    name: 'Home & Living',
    description: 'Sofas, beds, dining tables & appliances',
  },
  {
    slug: 'laptops',
    name: 'Laptops',
    description: 'Ultrabooks, gaming & workstation rigs',
  },
  {
    slug: 'mobile-phones',
    name: 'Mobile Phones',
    description: 'Flagships, foldables & endurance 5G',
  },
];

export const DEFAULT_PRODUCT_IMAGE =
  '/src/assets/images/product_default_placeholder_1797072125654.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    slug: 'soundpulse-pro-anc-headphones',
    name: 'SoundPulse Pro ANC Headphones',
    category: 'electronics',
    categoryName: 'Electronics',
    price: 12499,
    originalPrice: 17999,
    rating: 4.8,
    reviewCount: 412,
    stock: 28,
    shortDescription: 'Adaptive noise cancelling wireless over-ear headphones with 40-hour battery.',
    fullDescription:
      'Immerse yourself in studio-grade acoustics with SoundPulse Pro. Engineered with 40mm custom neodymium drivers, adaptive noise cancellation, and plush memory-foam ear cushions for all-day comfort.',
    imageUrl: '/src/assets/images/product_anc_headphones_1797072122385.jpg',
    featured: true,
    specs: [
      { label: 'Driver Size', value: '40mm Dynamic' },
      { label: 'Battery Life', value: 'Up to 40 Hours' },
      { label: 'Connectivity', value: 'Bluetooth 5.3 & USB-C' },
      { label: 'Weight', value: '254g' },
      { label: 'Warranty', value: '2 Years' },
    ],
  },
  {
    id: 3,
    slug: 'boombox-mini-waterproof-speaker',
    name: 'BoomBox Mini Waterproof Speaker',
    category: 'electronics',
    categoryName: 'Electronics',
    price: 4999,
    originalPrice: 6999,
    rating: 4.6,
    reviewCount: 276,
    stock: 42,
    shortDescription: 'IP67 waterproof portable Bluetooth speaker with 360-degree bass.',
    fullDescription:
      'Built for trails, patios, and poolside listening, the BoomBox Mini packs dual passive radiators and an acoustic waveguide into a pocketable IP67 waterproof shell with 18 hours of continuous playback.',
    imageUrl: '/src/assets/images/product_waterproof_speaker_1797072123961.jpg',
    featured: true,
    specs: [
      { label: 'Ingress Protection', value: 'IP67 Waterproof & Dustproof' },
      { label: 'Output Power', value: '24W RMS Dual Driver' },
      { label: 'Battery Life', value: 'Up to 18 Hours' },
      { label: 'Connectivity', value: 'Bluetooth 5.3 & PartyLink' },
      { label: 'Weight', value: '410g' },
    ],
  },
  {
    id: 2,
    slug: 'visionx-55-4k-qled-smart-tv',
    name: 'VisionX 55" 4K QLED Smart TV',
    category: 'electronics',
    categoryName: 'Electronics',
    price: 44990,
    originalPrice: 64990,
    rating: 4.7,
    reviewCount: 189,
    stock: 14,
    shortDescription: 'Quantum Dot 4K HDR10+ display with Dolby Atmos and 120Hz refresh.',
    fullDescription:
      'Cinema-grade contrast meets next-gen gaming fluidity. VisionX 55" pairs a full-array Quantum Dot panel with native 120Hz VRR, HDMI 2.1 ports, and integrated Dolby Atmos spatial speakers.',
    imageUrl: '/src/assets/images/product_qled_smart_tv_1797072124165.jpg',
    featured: true,
    specs: [
      { label: 'Panel Type', value: '55" 4K QLED (3840 × 2160)' },
      { label: 'Refresh Rate', value: '120Hz Native + VRR' },
      { label: 'HDR Formats', value: 'Dolby Vision IQ & HDR10+' },
      { label: 'Audio', value: '40W 2.1ch Dolby Atmos' },
      { label: 'Ports', value: '4× HDMI 2.1, eARC, Wi-Fi 6' },
    ],
  },
  {
    id: 4,
    slug: 'aerobook-pro-14-ultrabook',
    name: 'AeroBook Pro 14" Ultrabook (16GB / 512GB)',
    category: 'laptops',
    categoryName: 'Laptops',
    price: 89990,
    originalPrice: 109990,
    rating: 4.9,
    reviewCount: 158,
    stock: 19,
    shortDescription: 'CNC aluminum 14-inch ultrabook with 12-core processor, 16GB RAM, and 512GB SSD.',
    fullDescription:
      'Milled from recycled aerospace aluminum, the AeroBook Pro 14 delivers silent fanless responsiveness for everyday productivity and creative workflows, paired with a 3K 120Hz anti-reflective display and dual Thunderbolt 4 ports.',
    imageUrl: '/src/assets/images/product_ultrabook_laptop_1797071662855.jpg',
    featured: true,
    specs: [
      { label: 'Processor', value: '12-Core Ultra Efficiency Silicon' },
      { label: 'Memory & Storage', value: '16GB LPDDR5X / 512GB NVMe SSD' },
      { label: 'Display', value: '14.2" 3K Liquid IPS 120Hz' },
      { label: 'Battery Life', value: 'Up to 18 Hours' },
      { label: 'Weight', value: '1.28 kg' },
    ],
  },
  {
    id: 5,
    slug: 'auraphone-16-pro-titanium',
    name: 'AuraPhone 16 Pro Titanium (256GB)',
    category: 'mobile-phones',
    categoryName: 'Mobile Phones',
    price: 74990,
    originalPrice: 84990,
    rating: 4.8,
    reviewCount: 324,
    stock: 31,
    shortDescription: 'Grade-5 titanium 5G flagship with 50MP triple-lens telephoto optical camera.',
    fullDescription:
      'Engineered around a brushed titanium frame and ceramic-shield glass, AuraPhone 16 Pro captures low-light 4K HDR video effortlessly while delivering all-day battery life and 5x optical zoom.',
    imageUrl: '/src/assets/images/product_flagship_smartphone_1797071662321.jpg',
    featured: true,
    specs: [
      { label: 'Display', value: '6.5" LTPO OLED 1–120Hz' },
      { label: 'Memory & Storage', value: '12GB RAM / 256GB UFS 4.0' },
      { label: 'Camera System', value: '50MP Main + 48MP 5x Telephoto' },
      { label: 'Frame Material', value: 'Grade-5 Brushed Titanium' },
      { label: 'Water Resistance', value: 'IP68 (6m / 30 min)' },
    ],
  },
  {
    id: 6,
    slug: 'aerobrew-precision-espresso-system',
    name: 'AeroBrew Precision Espresso System',
    category: 'home-appliances',
    categoryName: 'Home & Living',
    price: 31990,
    originalPrice: 38990,
    rating: 4.7,
    reviewCount: 94,
    stock: 11,
    shortDescription: 'PID thermal-controlled espresso machine with integrated conical burr grinder.',
    fullDescription:
      'Pull barista-caliber shots at home in under 45 seconds. Features digital PID temperature stability, 15-bar Italian pump pressure, and a micro-foam steam wand in brushed stainless steel.',
    imageUrl: '/src/assets/images/product_espresso_appliance_1797071663242.jpg',
    specs: [
      { label: 'Pressure', value: '15-Bar Commercial Pump' },
      { label: 'Heating System', value: 'Dual Thermoblock PID' },
      { label: 'Grinder', value: '30-Step Conical Steel Burr' },
      { label: 'Water Tank', value: '2.2L Removable Reservoir' },
      { label: 'Dimensions', value: '31 × 33 × 40 cm' },
    ],
  },
  {
    id: 7,
    slug: 'northline-weatherproof-tech-shell',
    name: 'Northline Weatherproof Tech Shell',
    category: 'fashion',
    categoryName: 'Fashion',
    price: 11499,
    originalPrice: 14999,
    rating: 4.6,
    reviewCount: 215,
    stock: 36,
    shortDescription: '3-layer seam-sealed breathable commuter jacket in slate navy.',
    fullDescription:
      'Designed for unpredictable monsoon commutes and travel, the Northline Tech Shell pairs a 20,000mm waterproof membrane with articulated stretch panels and YKK AquaGuard zippers.',
    imageUrl: '/src/assets/images/product_technical_jacket_1797071660492.jpg',
    specs: [
      { label: 'Membrane', value: '3-Layer 20K Waterproof / Breathable' },
      { label: 'Seams', value: '100% Ultrasonic Taped' },
      { label: 'Hardware', value: 'YKK AquaGuard Zippers' },
      { label: 'Fit', value: 'Tailored Articulated Commuter' },
      { label: 'Care', value: 'Machine Wash Cold' },
    ],
  },
  {
    id: 8,
    slug: 'magdock-3-in-1-aluminum-station',
    name: 'MagDock 3-in-1 Aluminum Station',
    category: 'accessories',
    categoryName: 'Accessories',
    price: 6499,
    originalPrice: 8499,
    rating: 4.8,
    reviewCount: 382,
    stock: 54,
    shortDescription: 'Qi2 15W magnetic wireless charging stand for phone, watch, and earbuds.',
    fullDescription:
      'Declutter your desk or nightstand with weighted CNC aluminum construction, certified Qi2 15W magnetic fast charging, integrated watch puck, and a braided 2m USB-C power cable.',
    imageUrl: '/src/assets/images/product_charging_dock_1797071660408.jpg',
    specs: [
      { label: 'Wireless Standard', value: 'Qi2 Certified 15W Fast Charge' },
      { label: 'Simultaneous Devices', value: 'Phone + Smartwatch + Earbuds' },
      { label: 'Material', value: 'Weighted Anodized Aluminum' },
      { label: 'Included Cable', value: '2m Braided USB-C to USB-C' },
      { label: 'Warranty', value: '2 Years' },
    ],
  },
  {
    id: 9,
    slug: 'chronotech-titanium-smartwatch',
    name: 'ChronoTech Titanium Smartwatch',
    category: 'accessories',
    categoryName: 'Accessories',
    price: 19990,
    originalPrice: 24990,
    rating: 4.9,
    reviewCount: 147,
    stock: 22,
    shortDescription: 'Sapphire crystal GPS smartwatch with 10-day battery and titanium bezel.',
    fullDescription:
      'Built for endurance and daily polish, the ChronoTech Titanium features a scratch-proof sapphire lens, dual-band precision GPS, continuous heart-rate telemetry, and 5ATM swim resistance.',
    imageUrl: '/src/assets/images/product_smartwatch_titanium_1797071664119.jpg',
    featured: true,
    specs: [
      { label: 'Case Material', value: 'Brushed Grade-5 Titanium' },
      { label: 'Crystal', value: 'Flat Sapphire Glass' },
      { label: 'Battery Life', value: 'Up to 10 Days' },
      { label: 'Water Rating', value: '5ATM (50m)' },
      { label: 'Navigation', value: 'Dual-Frequency GPS / Galileo' },
    ],
  },
  {
    id: 10,
    slug: 'stridex-knit-urban-runners',
    name: 'StrideX Knit Urban Runners',
    category: 'fashion',
    categoryName: 'Fashion',
    price: 9499,
    originalPrice: 12499,
    rating: 4.8,
    reviewCount: 264,
    stock: 44,
    shortDescription: 'Breathable engineered-knit running shoes with nitrogen-infused foam sole.',
    fullDescription:
      'Built for high-mileage city streets and all-day travel, the StrideX Knit Urban Runners combine a seamless 3D-knit upper with a responsive dual-density midsole and high-traction carbon rubber outsole.',
    imageUrl: '/src/assets/images/product_running_sneakers_1797081775109.jpg',
    featured: true,
    specs: [
      { label: 'Upper Material', value: 'Engineered 3D Breathable Knit' },
      { label: 'Midsole Cushion', value: 'Dual-Density Nitrogen Foam' },
      { label: 'Outsole', value: 'High-Abrasion Carbon Rubber' },
      { label: 'Drop', value: '8mm Heel-to-Toe' },
      { label: 'Weight', value: '248g (UK 8)' },
    ],
  },
  {
    id: 11,
    slug: 'voyager-ballistic-tech-backpack',
    name: 'Voyager Ballistic Tech Backpack',
    category: 'accessories',
    categoryName: 'Accessories',
    price: 10499,
    originalPrice: 13499,
    rating: 4.9,
    reviewCount: 318,
    stock: 32,
    shortDescription: '1680D ballistic nylon laptop bag and commuter backpack with suspended 16" sleeve.',
    fullDescription:
      'Engineered to protect your daily tech kit, this structured 22L commuter backpack features weather-resistant 1680D ballistic nylon, YKK coated zippers, a fleece-lined 16-inch laptop compartment, and luggage pass-through.',
    imageUrl: '/src/assets/images/product_commuter_backpack_1797081775085.jpg',
    featured: true,
    specs: [
      { label: 'Shell Fabric', value: '1680D Ballistic Nylon (DWR Coated)' },
      { label: 'Capacity', value: '22 Liters' },
      { label: 'Laptop Fit', value: 'Up to 16" Suspended Sleeve' },
      { label: 'Hardware', value: 'YKK AquaGuard Zippers' },
      { label: 'Weight', value: '1.05 kg' },
    ],
  },
  {
    id: 12,
    slug: 'horizon-structured-weekender-bag',
    name: 'Horizon Structured Weekender Bag',
    category: 'fashion',
    categoryName: 'Fashion',
    price: 14999,
    originalPrice: 18999,
    rating: 4.8,
    reviewCount: 142,
    stock: 19,
    shortDescription: 'Waxed canvas and full-grain leather carry-on duffel travel bag.',
    fullDescription:
      'Crafted for effortless 3-day getaways, the Horizon Weekender Bag pairs heavy-gauge olive waxed canvas with full-grain leather trim, solid gunmetal buckles, an internal shoe pocket, and cabin-compliant dimensions.',
    imageUrl: '/src/assets/images/product_leather_duffel_1797081773342.jpg',
    featured: true,
    specs: [
      { label: 'Materials', value: '18oz Waxed Canvas & Full-Grain Leather' },
      { label: 'Capacity', value: '38 Liters (Cabin Compliant)' },
      { label: 'Compartments', value: 'Main Bay + Shoe Vault + 15" Sleeve' },
      { label: 'Strap', value: 'Detachable Padded Leather Shoulder Strap' },
      { label: 'Dimensions', value: '52 × 28 × 26 cm' },
    ],
  },
  {
    id: 13,
    slug: 'merinocore-tailored-crewneck',
    name: 'MerinoCore Tailored Crewneck',
    category: 'fashion',
    categoryName: 'Fashion',
    price: 7499,
    originalPrice: 9999,
    rating: 4.7,
    reviewCount: 193,
    stock: 48,
    shortDescription: 'Extra-fine 100% Australian merino wool knit sweater in heather slate.',
    fullDescription:
      'Naturally thermoregulating and odor-resistant, the MerinoCore Tailored Crewneck is spun from 19.5-micron combed merino yarn for a smooth, pill-resistant drape suited to office layers or weekend travel.',
    imageUrl: '/src/assets/images/product_merino_sweater_1797081775874.jpg',
    specs: [
      { label: 'Fabric', value: '100% Extra-Fine 19.5μm Merino Wool' },
      { label: 'Gauge', value: '7-Gauge Midweight Knit' },
      { label: 'Fit', value: 'Modern Tailored Standard' },
      { label: 'Features', value: 'Reinforced Ribbed Collar & Cuffs' },
      { label: 'Care', value: 'Cold Gentle Wool Cycle' },
    ],
  },
  {
    id: 14,
    slug: 'lumina-x1-mirrorless-4k-camera',
    name: 'Lumina X1 Mirrorless 4K Camera',
    category: 'electronics',
    categoryName: 'Electronics',
    price: 94990,
    originalPrice: 114990,
    rating: 4.9,
    reviewCount: 116,
    stock: 9,
    shortDescription: 'Full-frame 4K60p mirrorless camera kit with 35mm f/2 prime lens.',
    fullDescription:
      'Capture razor-sharp stills and cinema-grade 10-bit 4K video in a magnesium-alloy rangefinder body. Includes 5-axis in-body stabilization, dual UHS-II card slots, and a crisp 35mm f/2 prime lens.',
    imageUrl: '/src/assets/images/product_mirrorless_camera_1797081775144.jpg',
    featured: true,
    specs: [
      { label: 'Sensor', value: '33MP Full-Frame Back-Illuminated CMOS' },
      { label: 'Video Recording', value: '4K 60fps 10-Bit 4:2:2' },
      { label: 'Included Lens', value: '35mm f/2.0 Prime (Included)' },
      { label: 'Stabilization', value: '5-Axis 7-Stop IBIS' },
      { label: 'Body Material', value: 'Weather-Sealed Magnesium Alloy' },
    ],
  },
  {
    id: 15,
    slug: 'keycraft-wireless-mechanical-keyboard',
    name: 'KeyCraft Wireless Mechanical Keyboard',
    category: 'electronics',
    categoryName: 'Electronics',
    price: 11499,
    originalPrice: 14499,
    rating: 4.8,
    reviewCount: 285,
    stock: 37,
    shortDescription: '75% CNC aluminum hot-swappable tri-mode mechanical keyboard with PBT keycaps.',
    fullDescription:
      'Tuned with gasket-mount acoustic foam and factory-lubed tactile switches, the KeyCraft 75% pairs a solid anodized aluminum chassis with tri-mode Bluetooth 5.3, 2.4GHz low-latency wireless, and USB-C.',
    imageUrl: '/src/assets/images/product_mech_keyboard_1797081775779.jpg',
    featured: true,
    specs: [
      { label: 'Layout', value: '75% Compact (84 Keys + Rotary Knob)' },
      { label: 'Chassis', value: 'CNC Anodized Aluminum' },
      { label: 'Connectivity', value: '2.4GHz Wireless, Bluetooth 5.3, USB-C' },
      { label: 'Keycaps', value: 'Double-Shot Matte PBT' },
      { label: 'Battery Life', value: 'Up to 180 Hours (4000mAh)' },
    ],
  },
  {
    id: 16,
    slug: 'nordicluxe-3-seater-lounge-sofa',
    name: 'NordicLuxe 3-Seater Lounge Sofa',
    category: 'home-appliances',
    categoryName: 'Home & Living',
    price: 42990,
    originalPrice: 54990,
    rating: 4.8,
    reviewCount: 164,
    stock: 8,
    shortDescription: 'Kiln-dried solid oak 3-seater linen upholstered living room sofa.',
    fullDescription:
      'Designed for modern living rooms, the NordicLuxe 3-Seater Lounge Sofa pairs stain-resistant slate linen upholstery with high-resilience pocket-spring cushions and solid oak tapered legs.',
    imageUrl: '/src/assets/images/product_modern_sofa_1797082446966.jpg',
    featured: true,
    specs: [
      { label: 'Seating Capacity', value: '3-Seater Lounge Sofa' },
      { label: 'Upholstery', value: 'Breathable Stain-Guard Linen Blend' },
      { label: 'Frame & Legs', value: 'Kiln-Dried Solid Oak Timber' },
      { label: 'Dimensions', value: '215 × 90 × 84 cm' },
      { label: 'Warranty', value: '5 Years Frame Warranty' },
    ],
  },
  {
    id: 17,
    slug: 'timbercraft-6-seater-dining-table',
    name: 'TimberCraft 6-Seater Dining Table Set',
    category: 'home-appliances',
    categoryName: 'Home & Living',
    price: 48990,
    originalPrice: 61990,
    rating: 4.9,
    reviewCount: 112,
    stock: 6,
    shortDescription: 'Solid European oak 6-seater architectural dining table with matching chairs.',
    fullDescription:
      'Crafted from sustainably harvested solid white oak with hand-rubbed matte oil protection, this 6-seater dining table brings warm architectural proportions and durable joinery to family dining spaces.',
    imageUrl: '/src/assets/images/product_dining_table_1797082448644.jpg',
    featured: true,
    specs: [
      { label: 'Seating Capacity', value: '6-Seater Dining Table + 4 Chairs' },
      { label: 'Material', value: '100% Solid European White Oak' },
      { label: 'Finish', value: 'Water-Resistant Matte Natural Oil' },
      { label: 'Table Dimensions', value: '180 × 90 × 76 cm' },
      { label: 'Assembly', value: 'Complimentary In-Home Assembly' },
    ],
  },
  {
    id: 18,
    slug: 'cloudrest-upholstered-king-bed',
    name: 'CloudRest Upholstered King Bed',
    category: 'home-appliances',
    categoryName: 'Home & Living',
    price: 52990,
    originalPrice: 67990,
    rating: 4.8,
    reviewCount: 138,
    stock: 7,
    shortDescription: 'King-size cushioned headboard platform bed with solid walnut base.',
    fullDescription:
      'Transform your bedroom sanctuary with the CloudRest King Platform Bed. Built with a noise-free slatted steel-and-walnut support deck, plush padded headboard, and generous under-bed clearance.',
    imageUrl: '/src/assets/images/product_king_bed_1797082447392.jpg',
    specs: [
      { label: 'Bed Size', value: 'King Size (183 × 203 cm Mattress Fit)' },
      { label: 'Base Structure', value: 'Solid Walnut & Reinforced Steel Slats' },
      { label: 'Headboard', value: 'Padded Dove-Gray Woven Fabric' },
      { label: 'Load Rating', value: 'Up to 450 kg' },
      { label: 'Warranty', value: '5 Years Structural Warranty' },
    ],
  },
  {
    id: 19,
    slug: 'modena-walnut-coffee-table-set',
    name: 'Modena Walnut Coffee & Side Table Set',
    category: 'home-appliances',
    categoryName: 'Home & Living',
    price: 18499,
    originalPrice: 23999,
    rating: 4.7,
    reviewCount: 205,
    stock: 16,
    shortDescription: 'Two-piece solid walnut and powder-coated steel center & side table set.',
    fullDescription:
      'Anchored by chamfered solid American walnut tabletops and matte black powder-coated steel frames, the Modena 2-piece center table and round side table fit effortlessly beside sofas and reading corners.',
    imageUrl: '/src/assets/images/product_work_table_1797082448265.jpg',
    specs: [
      { label: 'Set Includes', value: '1 Rectangular Coffee Table + 1 Round Side Table' },
      { label: 'Top Material', value: 'Solid Walnut Veneer Over Hardwood Core' },
      { label: 'Frame', value: 'Powder-Coated Matte Black Steel' },
      { label: 'Coffee Table Size', value: '120 × 60 × 42 cm' },
      { label: 'Side Table Size', value: '50 cm Diameter × 52 cm Height' },
    ],
  },
  {
    id: 20,
    slug: 'novablade-16-rtx-gaming-laptop',
    name: 'NovaBlade 16 RTX Gaming & Creator Laptop (i9 / RTX 4070 / 32GB / 1TB)',
    category: 'laptops',
    categoryName: 'Laptops',
    price: 144990,
    originalPrice: 169990,
    rating: 4.9,
    reviewCount: 129,
    stock: 11,
    shortDescription: 'Intel Core i9-14900HX, RTX 4070 8GB, 32GB DDR5, 1TB Gen4 SSD, 240Hz QHD+.',
    fullDescription:
      'Built for AAA gaming, 3D rendering, and AI workloads, the NovaBlade 16 combines a 24-core Intel Core i9 processor with dedicated NVIDIA GeForce RTX 4070 graphics, vapor-chamber cooling, and a calibrated 240Hz display.',
    imageUrl: '/src/assets/images/product_gaming_laptop_1797082447396.jpg',
    featured: true,
    specs: [
      { label: 'Processor', value: 'Intel Core i9-14900HX (24 Cores)' },
      { label: 'Graphics', value: 'NVIDIA GeForce RTX 4070 8GB GDDR6' },
      { label: 'Memory & Storage', value: '32GB DDR5-5600 / 1TB PCIe Gen4 SSD' },
      { label: 'Display', value: '16.0" QHD+ 240Hz 100% DCI-P3' },
      { label: 'Cooling', value: 'Dual-Fan Vapor Chamber Thermal System' },
    ],
  },
  {
    id: 21,
    slug: 'workmate-15-ryzen-9-workstation',
    name: 'WorkMate 15 Ryzen 9 Workstation (32GB / 2TB OLED)',
    category: 'laptops',
    categoryName: 'Laptops',
    price: 104990,
    originalPrice: 124990,
    rating: 4.8,
    reviewCount: 98,
    stock: 15,
    shortDescription: 'AMD Ryzen 9 8945HS, 32GB RAM, 2TB NVMe SSD, 15.6" Anti-Glare OLED.',
    fullDescription:
      'Configured for software engineers, analysts, and studio editors, the WorkMate 15 pairs an AMD Ryzen 9 processor with massive 2TB NVMe storage, 32GB RAM, a full-size backlit keyboard, and enterprise fingerprint security.',
    imageUrl: '/src/assets/images/product_ultrabook_laptop_1797071662855.jpg',
    specs: [
      { label: 'Processor', value: 'AMD Ryzen 9 8945HS (8C / 16T)' },
      { label: 'Memory & Storage', value: '32GB LPDDR5 / 2TB Dual NVMe SSD' },
      { label: 'Display', value: '15.6" 2.8K Anti-Glare OLED 120Hz' },
      { label: 'Ports & Security', value: '2× USB4, HDMI 2.1, IR + Fingerprint' },
      { label: 'Weight', value: '1.54 kg' },
    ],
  },
  {
    id: 22,
    slug: 'foldaura-z5-dual-oled-5g-foldable',
    name: 'FoldAura Z5 Dual-OLED 5G Foldable (16GB / 512GB)',
    category: 'mobile-phones',
    categoryName: 'Mobile Phones',
    price: 119990,
    originalPrice: 139990,
    rating: 4.9,
    reviewCount: 143,
    stock: 12,
    shortDescription: '7.6" unfolding tablet-grade AMOLED screen, zero-gap titanium hinge, 512GB.',
    fullDescription:
      'Unfold pocket-sized productivity. The FoldAura Z5 opens into an expansive 7.6-inch 120Hz AMOLED canvas for split-screen multitasking, stylus sketching, and desktop-class multitasking with a zero-gap titanium hinge.',
    imageUrl: '/src/assets/images/product_foldable_phone_1797082448897.jpg',
    featured: true,
    specs: [
      { label: 'Main & Cover Screens', value: '7.6" Inner Foldable + 6.3" Outer AMOLED' },
      { label: 'Processor', value: 'Snapdragon 8 Gen 3 Flagship 5G' },
      { label: 'Memory & Storage', value: '16GB RAM / 512GB UFS 4.0' },
      { label: 'Hinge & Durability', value: 'Zero-Gap Titanium Hinge (IPX8)' },
      { label: 'Special Features', value: 'Multi-Window Split View & Stylus Support' },
    ],
  },
  {
    id: 23,
    slug: 'voltmax-5g-endurance-pro',
    name: 'VoltMax 5G Endurance Pro (6500mAh / 120W Charge)',
    category: 'mobile-phones',
    categoryName: 'Mobile Phones',
    price: 38990,
    originalPrice: 46990,
    rating: 4.7,
    reviewCount: 287,
    stock: 46,
    shortDescription: '6500mAh silicon-carbon 3-day battery, 120W HyperCharge, 144Hz AMOLED, IP69.',
    fullDescription:
      'Engineered for non-stop power users, VoltMax 5G Endurance Pro packs a massive 6500mAh silicon-carbon battery into a slim 8.1mm body, refilling from 0% to 100% in 24 minutes with the included 120W GaN charger.',
    imageUrl: '/src/assets/images/product_flagship_smartphone_1797071662321.jpg',
    specs: [
      { label: 'Battery & Charging', value: '6500mAh Silicon-Carbon + 120W HyperCharge' },
      { label: 'Display', value: '6.78" 1.5K 144Hz Curved AMOLED' },
      { label: 'Memory & Storage', value: '12GB RAM / 256GB Storage' },
      { label: 'Durability', value: 'IP69 High-Pressure Dust & Water Proof' },
      { label: 'Connectivity', value: 'Dual 5G SIM, Wi-Fi 7, NFC, IR Blaster' },
    ],
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'NM-10452',
    createdAt: '2026-12-08T14:20:00Z',
    status: 'Shipped',
    paymentMethod: 'UPI',
    upiId: 'arjun.mehta@okaxis',
    upiApp: 'Google Pay',
    shipping: {
      fullName: 'Arjun Mehta',
      email: 'arjun.mehta@haroba.in',
      phone: '+91 98765 43210',
      address: '100 Feet Road, Indiranagar',
      city: 'Bengaluru, Karnataka',
      postalCode: '560038',
    },
    items: [
      {
        productId: 1,
        slug: 'soundpulse-pro-anc-headphones',
        name: 'SoundPulse Pro ANC Headphones',
        imageUrl: PRODUCTS[0].imageUrl,
        unitPrice: 12499,
        quantity: 1,
      },
      {
        productId: 8,
        slug: 'magdock-3-in-1-aluminum-station',
        name: 'MagDock 3-in-1 Aluminum Station',
        imageUrl: PRODUCTS[7].imageUrl,
        unitPrice: 6499,
        quantity: 1,
      },
    ],
    subtotal: 18998,
    shippingFee: 0,
    tax: 3420,
    total: 22418,
  },
  {
    id: 'NM-10398',
    createdAt: '2026-11-24T09:45:00Z',
    status: 'Delivered',
    paymentMethod: 'Cash on Delivery',
    shipping: {
      fullName: 'Arjun Mehta',
      email: 'arjun.mehta@haroba.in',
      phone: '+91 98765 43210',
      address: '100 Feet Road, Indiranagar',
      city: 'Bengaluru, Karnataka',
      postalCode: '560038',
    },
    items: [
      {
        productId: 3,
        slug: 'boombox-mini-waterproof-speaker',
        name: 'BoomBox Mini Waterproof Speaker',
        imageUrl: PRODUCTS[1].imageUrl,
        unitPrice: 4999,
        quantity: 2,
      },
    ],
    subtotal: 9998,
    shippingFee: 0,
    tax: 1800,
    total: 11798,
  },
];

export function formatCurrency(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function getDiscountPercentage(price: number, originalPrice?: number): number {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

function getSearchTokenVariants(raw: string): string[] {
  const variants = new Set<string>([raw]);
  if (raw.length > 4 && (raw.endsWith('ches') || raw.endsWith('shes') || raw.endsWith('xes'))) {
    variants.add(raw.slice(0, -2));
  } else if (raw.length > 3 && raw.endsWith('ies')) {
    variants.add(`${raw.slice(0, -3)}y`);
  } else if (raw.length > 3 && raw.endsWith('es') && !raw.endsWith('ses')) {
    variants.add(raw.slice(0, -1));
  } else if (raw.length > 3 && raw.endsWith('s') && !raw.endsWith('ss')) {
    variants.add(raw.slice(0, -1));
  }
  return Array.from(variants);
}

export function searchProducts(query: string, source: Product[] = PRODUCTS): Product[] {
  const cleaned = query.trim().toLowerCase();
  if (!cleaned) return source;

  const rawTokens = cleaned.split(/\s+/).filter(Boolean);

  const scored = source
    .map((product) => {
      const nameLower = product.name.toLowerCase();
      const shortLower = product.shortDescription.toLowerCase();
      const fullLower = product.fullDescription.toLowerCase();
      const specsLower = product.specs.map((s) => `${s.label} ${s.value}`.toLowerCase()).join(' ');
      const categoryLower = product.categoryName.toLowerCase();

      const combinedText = `${nameLower} ${shortLower} ${fullLower} ${specsLower} ${categoryLower}`;
      const allTokensMatch = rawTokens.every((raw) =>
        getSearchTokenVariants(raw).some((variant) => combinedText.includes(variant))
      );
      if (!allTokensMatch) return null;

      let score = 0;
      if (nameLower === cleaned) score += 100;
      if (nameLower.startsWith(cleaned)) score += 50;
      if (nameLower.includes(cleaned)) score += 35;
      for (const raw of rawTokens) {
        const variants = getSearchTokenVariants(raw);
        if (variants.some((v) => nameLower.includes(v))) score += 20;
        if (variants.some((v) => shortLower.includes(v))) score += 8;
        if (variants.some((v) => specsLower.includes(v))) score += 5;
        if (variants.some((v) => fullLower.includes(v))) score += 3;
      }

      return { product, score };
    })
    .filter((entry): entry is { product: Product; score: number } => entry !== null);

  scored.sort((a, b) => b.score - a.score);
  return scored.map((entry) => entry.product);
}
