export type SareeCategory =
  | 'All'
  | 'Cotton Sarees'
  | 'Chiffon Sarees'
  | 'Georgette Sarees'
  | 'Linen Sarees'
  | 'Banarasi Sarees'
  | 'Tussar Silk Sarees'
  | 'Kanjeevaram Sarees';

export type StockStatus = 'In stock' | 'Only a few pieces left' | 'Out of stock';

export interface ProductGalleryImage {
  src: string;
  alt: string;
  label?: string;
  cropStyle?: {
    left: string;
    top: string;
    width: string;
    height: string;
  };
}

export interface ProductColorVariant {
  name: string;
  hex: string;
}

export interface ProductSpecifications {
  fabric: string;
  weaveType: string;
  zariType?: string;
  pattern: string;
  sareeLength: string;
  sareeWidth: string;
  blousePiece: string;
  blouseLength?: string;
  occasion: string;
  origin: string;
}

export interface ProductBlouseDetails {
  included: boolean;
  colour: string;
  fabric: string;
  dimensions: string;
  stitchingAvailable: boolean;
}

export interface ProductCareInstructions {
  washing: string;
  dryCleaning: string;
  ironing: string;
  storage: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  fabricLabel: string;
  category: Exclude<SareeCategory, 'All'>;
  price: number;
  compareAtPrice?: number;
  colorName: string;
  colorHex: string;
  colorVariants?: ProductColorVariant[];
  stockStatus: StockStatus;
  sizeLabel: string;
  sizes?: string[];
  unavailableSizes?: string[];
  hasOptions?: boolean;
  description: string;
  aboutDetails: string;
  specifications: ProductSpecifications;
  blouseDetails: ProductBlouseDetails;
  careInstructions: ProductCareInstructions;
  imageCropStyle: {
    left: string;
    top: string;
    width: string;
    height: string;
  };
  gallery?: ProductGalleryImage[];
  isBestseller?: boolean;
  isNewArrival?: boolean;
}

export interface CategoryItem {
  name: Exclude<SareeCategory, 'All'>;
  image: string;
}

export interface OccasionItem {
  eyebrow: string;
  title: string;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}
