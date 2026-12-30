export type CurrencyCode = "INR" | "USD";

export type GarmentCategory = "Sarees" | "Lehengas" | "Kurta Sets" | "Anarkalis" | "Dupattas";

export interface CustomTailoringSpec {
  tailoringMode: "standard" | "custom_blouse" | "unstitched_blouse";
  frontNeckline?: string;
  backNeckline?: string;
  sleeveStyle?: string;
  padding?: string;
  addFallPico?: boolean;
  bustInches?: number;
  waistInches?: number;
  blouseLengthInches?: number;
  shoulderInches?: number;
  armholeInches?: number;
  sleeveLengthInches?: number;
  fitNotes?: string;
}

export interface SizeStock {
  size: string;
  stock: number;
}

export interface ProductVariant {
  color: string;
  hex: string;
  imageUrl: string;
  hoverImageUrl: string;
  sizes: SizeStock[];
}

export interface ProductRecord {
  id: string;
  slug: string;
  sku: string;
  name: string;
  subtitle: string;
  description: string;
  category: GarmentCategory;
  occasion: "Bridal" | "Festive" | "Handloom" | "Daywear";
  fabric: string;
  weaveOrigin: string;
  dispatchTime: string;
  supportsCustomBlouse: boolean;
  supportsFallPico: boolean;
  featured: boolean;
  priceInr: number;
  compareAtPriceInr?: number;
  careInstructions: string[];
  craftDetails: string[];
  tags: string[];
  variants: ProductVariant[];
  totalStock: number;
  soldOut: boolean;
}

export interface LookbookHotspot {
  productSlug: string;
  label: string;
  xPercent: number;
  yPercent: number;
}

export interface LookbookPlate {
  plateNumber: string;
  title: string;
  caption: string;
  imageUrl: string;
  hotspots: LookbookHotspot[];
}

export interface CollectionRecord {
  id: string;
  slug: string;
  code: string;
  name: string;
  tagline: string;
  description: string;
  heroImage: string;
  featured: boolean;
  lookbook: LookbookPlate[];
}

export interface CartItemRecord {
  itemId: string;
  productId: string;
  productSlug: string;
  sku: string;
  name: string;
  color: string;
  colorHex: string;
  size: string;
  imageUrl: string;
  unitPriceInr: number;
  tailoringFeeInr: number;
  quantity: number;
  lineTotalInr: number;
  availableStock: number;
  inStock: boolean;
  tailoring?: CustomTailoringSpec | null;
}

export interface CartSummary {
  sessionId: string;
  items: CartItemRecord[];
  itemCount: number;
  subtotalInr: number;
  tailoringTotalInr: number;
  discountInr: number;
  shippingInr: number;
  freeShippingThresholdInr: number;
  remainingForFreeShippingInr: number;
  gstIncludedInr: number;
  totalInr: number;
  coupon: {
    code: string;
    description: string;
    discountType: "percent" | "flat";
    value: number;
  } | null;
  couponWarning?: string | null;
  currencyRates: { INR: number; USD: number };
  serverTime: string;
}

export type OrderStatus =
  | "confirmed"
  | "cutting_tailoring"
  | "quality_check"
  | "dispatched"
  | "delivered"
  | "cancelled";

export interface OrderRecord {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentMethod: "COD" | "SANDBOX_DEMO";
  customer: {
    fullName: string;
    email: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  items: Array<{
    productSlug: string;
    sku: string;
    name: string;
    color: string;
    size: string;
    imageUrl: string;
    unitPriceInr: number;
    tailoringFeeInr: number;
    quantity: number;
    lineTotalInr: number;
    tailoring?: CustomTailoringSpec | null;
  }>;
  couponCode?: string;
  subtotalInr: number;
  tailoringTotalInr: number;
  discountInr: number;
  shippingInr: number;
  gstIncludedInr: number;
  totalInr: number;
  notes?: string;
  statusHistory: Array<{
    status: OrderStatus;
    note: string;
    timestamp: string;
  }>;
  createdAt: string;
}

export interface AppointmentRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  occasionType: string;
  preferredMode: string;
  preferredDate: string;
  notes?: string;
  status: string;
  createdAt: string;
}
