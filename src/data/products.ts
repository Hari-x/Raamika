import { CategoryItem, OccasionItem, Product } from '@/types/store';

export const SAREE_CATEGORIES: CategoryItem[] = [
  { name: 'Cotton Sarees', image: '/images/cat-cotton.png' },
  { name: 'Chiffon Sarees', image: '/images/cat-chiffon.png' },
  { name: 'Georgette Sarees', image: '/images/cat-georgette.png' },
  { name: 'Linen Sarees', image: '/images/cat-linen.png' },
  { name: 'Banarasi Sarees', image: '/images/cat-georgette.png' },
  { name: 'Tussar Silk Sarees', image: '/images/cat-chiffon.png' },
  { name: 'Kanjeevaram Sarees', image: '/images/cat-kanjeevaram.png' },
];

export const OCCASIONS: OccasionItem[] = [
  {
    eyebrow: 'TOP PICKS FOR',
    title: 'Casual',
    image: '/images/occasion-casual.png',
  },
  {
    eyebrow: 'TOP PICKS FOR',
    title: 'Occasion',
    image: '/images/occasion-occasion.png',
  },
  {
    eyebrow: 'TOP PICKS FOR',
    title: 'Pujas',
    image: '/images/occasion-pujas.png',
  },
  {
    eyebrow: 'TOP PICKS FOR',
    title: 'Wedding',
    image: '/images/occasion-wedding.png',
  },
];

const DEFAULT_SILK_CARE = {
  washing: 'Do not machine wash or wring in water.',
  dryCleaning: 'Dry clean only to preserve pure silk sheen and zari lustre.',
  ironing: 'Steam or iron on low silk setting from the reverse side using a muslin cloth.',
  storage: 'Store wrapped in breathable unbleached cotton or muslin away from direct sunlight.',
};

export const PRODUCTS: Product[] = [
  {
    id: 'saree-01',
    sku: 'RMK-001',
    slug: 'chandrika-zari-border-saree',
    name: 'Chandrika Zari Border Saree',
    fabricLabel: 'BANARASI KATAN SILK',
    category: 'Banarasi Sarees',
    price: 18500,
    compareAtPrice: 21500,
    colorName: 'Olive Green',
    colorHex: '#6E7342',
    colorVariants: [
      { name: 'Olive Green', hex: '#6E7342' },
      { name: 'Deep Maroon', hex: '#641D2B' },
    ],
    stockStatus: 'In stock',
    sizeLabel: 'Size: S - XL',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    unavailableSizes: ['XL'],
    description:
      'Handwoven in Olive Green Banarasi Katan silk, this heirloom saree is framed with antique gold zari borders and a fluid, luminous drape suited for weddings and festive evenings.',
    aboutDetails:
      'Crafted on traditional pit looms in pure Katan mulberry silk, the Chandrika Zari Border Saree pairs an earthy olive green body with fine floral jaal motifs. Its antique gold zari border and richly woven pallu bring understated grandeur to weddings, receptions, and milestone pujas.',
    specifications: {
      fabric: 'Pure Banarasi Katan Silk',
      weaveType: 'Handloom Pit-Loom Weave',
      zariType: 'Tested Antique Gold Zari',
      pattern: 'Floral Jaal & Zari Border',
      sareeLength: '5.5 meters',
      sareeWidth: '1.15 meters',
      blousePiece: 'Included (Unstitched)',
      blouseLength: '0.85 meters',
      occasion: 'Wedding, Reception & Festive',
      origin: 'Varanasi, India',
    },
    blouseDetails: {
      included: true,
      colour: 'Olive Green',
      fabric: 'Pure Katan Silk with Zari Sleeve Border',
      dimensions: '0.85 meters × 1.15 meters',
      stitchingAvailable: true,
    },
    careInstructions: DEFAULT_SILK_CARE,
    imageCropStyle: {
      left: '-248.85%',
      top: '-105.01%',
      width: '393.45%',
      height: '210.08%',
    },
    isBestseller: true,
    isNewArrival: true,
  },
  {
    id: 'saree-02',
    sku: 'RMK-002',
    slug: 'meera-handloom-zari-saree',
    name: 'Meera Handloom Zari Saree',
    fabricLabel: 'KANJEEVARAM PURE SILK',
    category: 'Kanjeevaram Sarees',
    price: 18500,
    compareAtPrice: 20900,
    colorName: 'Olive Green',
    colorHex: '#6E7342',
    colorVariants: [
      { name: 'Olive Green', hex: '#6E7342' },
      { name: 'Antique Gold', hex: '#C49A52' },
    ],
    stockStatus: 'Only a few pieces left',
    sizeLabel: 'Size: S - XL',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    unavailableSizes: ['XL'],
    hasOptions: true,
    description:
      'Pure Kanjeevaram silk weave finished with traditional temple korvai borders and a richly detailed pallu for auspicious celebrations.',
    aboutDetails:
      'Woven using three-shuttle korvai technique in Kanchipuram, the Meera Handloom Zari Saree showcases crisp temple borders and delicate geometric buttis across a lustrous silk canvas.',
    specifications: {
      fabric: 'Pure Mulberry Kanjeevaram Silk',
      weaveType: 'Three-Shuttle Korvai Handloom',
      zariType: 'Pure Zari Finish',
      pattern: 'Temple Border & Traditional Buttis',
      sareeLength: '5.5 meters',
      sareeWidth: '1.15 meters',
      blousePiece: 'Included (Unstitched)',
      blouseLength: '0.90 meters',
      occasion: 'Bridal, Puja & Temple Ceremonies',
      origin: 'Kanchipuram, Tamil Nadu',
    },
    blouseDetails: {
      included: true,
      colour: 'Olive Green',
      fabric: 'Pure Mulberry Silk',
      dimensions: '0.90 meters × 1.15 meters',
      stitchingAvailable: true,
    },
    careInstructions: DEFAULT_SILK_CARE,
    imageCropStyle: {
      left: '-53.31%',
      top: '-105.01%',
      width: '393.45%',
      height: '210.08%',
    },
    isBestseller: true,
    isNewArrival: true,
  },
  {
    id: 'saree-03',
    sku: 'RMK-003',
    slug: 'arundhati-brocade-saree',
    name: 'Arundhati Brocade Saree',
    fabricLabel: 'TUSSAR SILK BROCADE',
    category: 'Tussar Silk Sarees',
    price: 18500,
    compareAtPrice: 22000,
    colorName: 'Olive Green',
    colorHex: '#6E7342',
    stockStatus: 'In stock',
    sizeLabel: 'Free Size',
    description:
      'Luminous Tussar silk brocade crafted by master weavers, paired with an unstitched matching blouse piece and organic textured drape.',
    aboutDetails:
      'Celebrated for its natural golden undertone and breathable slub texture, the Arundhati Brocade Saree features intricate woven motifs along the border and pallu.',
    specifications: {
      fabric: 'Pure Handspun Tussar Silk',
      weaveType: 'Handloom Brocade',
      zariType: 'Muted Gold Zari',
      pattern: 'Woven Brocade & Pallu Stripes',
      sareeLength: '5.5 meters',
      sareeWidth: '1.14 meters',
      blousePiece: 'Included (Unstitched)',
      blouseLength: '0.85 meters',
      occasion: 'Festive Gatherings & Day Weddings',
      origin: 'Bhagalpur, India',
    },
    blouseDetails: {
      included: true,
      colour: 'Olive Green',
      fabric: 'Pure Tussar Silk',
      dimensions: '0.85 meters × 1.14 meters',
      stitchingAvailable: false,
    },
    careInstructions: DEFAULT_SILK_CARE,
    imageCropStyle: {
      left: '-44.91%',
      top: '-4.96%',
      width: '393.45%',
      height: '210.08%',
    },
    isBestseller: true,
    isNewArrival: true,
  },
  {
    id: 'saree-04',
    sku: 'RMK-004',
    slug: 'nandini-heritage-silk-saree',
    name: 'Nandini Heritage Silk Saree',
    fabricLabel: 'HANDLOOM COTTON SILK',
    category: 'Cotton Sarees',
    price: 18500,
    compareAtPrice: 21000,
    colorName: 'Olive Green',
    colorHex: '#6E7342',
    stockStatus: 'In stock',
    sizeLabel: 'Size: S - XL',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    unavailableSizes: ['XL'],
    description:
      'Lightweight heritage cotton-silk weave with subtle geometric buttis and an understated zari selvedge ideal for intimate celebrations.',
    aboutDetails:
      'Designed for effortless all-day elegance, the Nandini Heritage Saree blends crisp combed cotton with fine silk warp threads for structure and comfort.',
    specifications: {
      fabric: 'Handloom Cotton Silk',
      weaveType: 'Handloom Extra-Weft',
      zariType: 'Subtle Antique Zari Selvedge',
      pattern: 'Minimal Geometric Buttis',
      sareeLength: '5.5 meters',
      sareeWidth: '1.15 meters',
      blousePiece: 'Included (Unstitched)',
      blouseLength: '0.85 meters',
      occasion: 'Casual Festive & Daytime Ceremonies',
      origin: 'Balaramapuram, Kerala',
    },
    blouseDetails: {
      included: true,
      colour: 'Olive Green',
      fabric: 'Cotton Silk',
      dimensions: '0.85 meters × 1.15 meters',
      stitchingAvailable: true,
    },
    careInstructions: DEFAULT_SILK_CARE,
    imageCropStyle: {
      left: '-253.62%',
      top: '-3.19%',
      width: '381.75%',
      height: '213.07%',
    },
    isBestseller: true,
    isNewArrival: true,
  },
  {
    id: 'saree-05',
    sku: 'RMK-005',
    slug: 'kavya-floral-organza-saree',
    name: 'Kavya Floral Silk Saree',
    fabricLabel: 'PURE CHIFFON SILK',
    category: 'Chiffon Sarees',
    price: 18500,
    compareAtPrice: 20500,
    colorName: 'Olive Green',
    colorHex: '#6E7342',
    stockStatus: 'In stock',
    sizeLabel: 'Size: S - XL',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    unavailableSizes: ['XL'],
    description:
      'Graceful floral jaal patterns woven across featherlight pure chiffon silk for effortless day-to-evening elegance.',
    aboutDetails:
      'Fluid, weightless, and softly translucent, the Kavya Floral Silk Saree drapes smoothly around the silhouette with delicate zari edging.',
    specifications: {
      fabric: 'Pure Chiffon Silk',
      weaveType: 'Handwoven Crepe-Twist Chiffon',
      zariType: 'Fine Resham & Zari',
      pattern: 'Botanical Floral Jaal',
      sareeLength: '5.5 meters',
      sareeWidth: '1.12 meters',
      blousePiece: 'Included (Unstitched)',
      blouseLength: '0.85 meters',
      occasion: 'Receptions & Evening Gatherings',
      origin: 'Jaipur, Rajasthan',
    },
    blouseDetails: {
      included: true,
      colour: 'Olive Green',
      fabric: 'Pure Silk Satin',
      dimensions: '0.85 meters × 1.12 meters',
      stitchingAvailable: true,
    },
    careInstructions: DEFAULT_SILK_CARE,
    imageCropStyle: {
      left: '-149%',
      top: '-4.96%',
      width: '393.45%',
      height: '210.08%',
    },
    isBestseller: true,
  },
  {
    id: 'saree-06',
    sku: 'RMK-006',
    slug: 'devika-tissue-zari-saree',
    name: 'Devika Tissue Zari Saree',
    fabricLabel: 'PURE GEORGETTE SILK',
    category: 'Georgette Sarees',
    price: 18500,
    compareAtPrice: 22500,
    colorName: 'Olive Green',
    colorHex: '#6E7342',
    stockStatus: 'Only a few pieces left',
    sizeLabel: 'Free Size',
    description:
      'Delicate shimmer weave with hand-finished tassels and timeless heirloom appeal across pure silk georgette.',
    aboutDetails:
      'Crafted in pure Banarasi georgette with a subtle metallic lustre, the Devika Tissue Zari Saree transitions gracefully from afternoon pujas to evening celebrations.',
    specifications: {
      fabric: 'Pure Silk Georgette',
      weaveType: 'Handloom Kadwa Weave',
      zariType: 'Tissue Gold Zari',
      pattern: 'All-Over Shimmer & Tassel Pallu',
      sareeLength: '5.5 meters',
      sareeWidth: '1.15 meters',
      blousePiece: 'Included (Unstitched)',
      blouseLength: '0.85 meters',
      occasion: 'Sangeet, Cocktail & Festive',
      origin: 'Varanasi, India',
    },
    blouseDetails: {
      included: true,
      colour: 'Olive Green',
      fabric: 'Pure Silk Georgette',
      dimensions: '0.85 meters × 1.15 meters',
      stitchingAvailable: false,
    },
    careInstructions: DEFAULT_SILK_CARE,
    imageCropStyle: {
      left: '-149%',
      top: '-105.01%',
      width: '393.45%',
      height: '210.08%',
    },
    isBestseller: true,
  },
  {
    id: 'saree-07',
    sku: 'RMK-007',
    slug: 'tarini-minimal-linen-saree',
    name: 'Tarini Minimal Linen Saree',
    fabricLabel: 'PURE HANDLOOM LINEN',
    category: 'Linen Sarees',
    price: 18500,
    compareAtPrice: 19900,
    colorName: 'Olive Green',
    colorHex: '#6E7342',
    stockStatus: 'In stock',
    sizeLabel: 'Size: S - XL',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    unavailableSizes: ['XL'],
    description:
      'Breathable artisanal linen weave with a crisp antique zari border, designed for refined daytime gatherings.',
    aboutDetails:
      'Woven from high-count European flax yarn on Indian handlooms, the Tarini Minimal Linen Saree softens with every wear while holding an architectural pleat.',
    specifications: {
      fabric: '100-Count Pure Handloom Linen',
      weaveType: 'Handloom Plain & Zari Border',
      zariType: 'Brushed Gold Zari',
      pattern: 'Minimal Solid & Contrast Pallu',
      sareeLength: '5.5 meters',
      sareeWidth: '1.15 meters',
      blousePiece: 'Included (Unstitched)',
      blouseLength: '0.85 meters',
      occasion: 'Daytime Events & Workwear',
      origin: 'Phulia, West Bengal',
    },
    blouseDetails: {
      included: true,
      colour: 'Olive Green',
      fabric: 'Pure Linen',
      dimensions: '0.85 meters × 1.15 meters',
      stitchingAvailable: true,
    },
    careInstructions: {
      washing: 'Gentle hand wash in cold water with mild liquid detergent.',
      dryCleaning: 'Dry clean recommended for the first wash to protect the zari.',
      ironing: 'Steam iron on medium-high setting while slightly damp.',
      storage: 'Fold neatly and store in a cool, dry wardrobe.',
    },
    imageCropStyle: {
      left: '-44.91%',
      top: '-4.96%',
      width: '393.45%',
      height: '210.08%',
    },
    isBestseller: true,
  },
  {
    id: 'saree-08',
    sku: 'RMK-008',
    slug: 'roshni-bridal-katan-saree',
    name: 'Roshni Bridal Katan Saree',
    fabricLabel: 'BANARASI KATAN SILK',
    category: 'Banarasi Sarees',
    price: 18500,
    compareAtPrice: 23000,
    colorName: 'Olive Green',
    colorHex: '#6E7342',
    colorVariants: [
      { name: 'Olive Green', hex: '#6E7342' },
      { name: 'Deep Maroon', hex: '#641D2B' },
    ],
    stockStatus: 'Only a few pieces left',
    sizeLabel: 'Free Size',
    description:
      'Richly detailed bridal Katan silk saree crafted for weddings, pujas, and milestone celebrations.',
    aboutDetails:
      'An heirloom bridal drape featuring dense kadwa motifs, scalloped zari borders, and a statement pallu woven over three weeks by master artisans.',
    specifications: {
      fabric: 'Pure Bridal Katan Silk',
      weaveType: 'Handloom Kadwa Brocade',
      zariType: 'Antique Gold Zari',
      pattern: 'Bridal Shikargah & Floral Medallions',
      sareeLength: '5.5 meters',
      sareeWidth: '1.15 meters',
      blousePiece: 'Included (Unstitched)',
      blouseLength: '0.90 meters',
      occasion: 'Bridal & Grand Weddings',
      origin: 'Varanasi, India',
    },
    blouseDetails: {
      included: true,
      colour: 'Olive Green',
      fabric: 'Pure Katan Silk',
      dimensions: '0.90 meters × 1.15 meters',
      stitchingAvailable: true,
    },
    careInstructions: DEFAULT_SILK_CARE,
    imageCropStyle: {
      left: '-248.85%',
      top: '-105.01%',
      width: '393.45%',
      height: '210.08%',
    },
    isBestseller: true,
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getRelatedProducts(current: Product, limit = 4): Product[] {
  return PRODUCTS.filter((p) => p.id !== current.id)
    .sort((a, b) => {
      const aScore =
        (a.category === current.category ? 2 : 0) +
        (a.fabricLabel === current.fabricLabel ? 1 : 0);
      const bScore =
        (b.category === current.category ? 2 : 0) +
        (b.fabricLabel === current.fabricLabel ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, limit);
}
