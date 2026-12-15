export type Locale = "en" | "de";

export interface BilingualText {
  en: string;
  de: string;
}

export type ProductCategory =
  | "Decor"
  | "Attire & Masks"
  | "Candles & Scents"
  | "Tableware"
  | "Curios";

export type MaterialSwatch =
  | "obsidian"
  | "velvet"
  | "crimson"
  | "bone"
  | "iron"
  | "pewter"
  | "brass"
  | "smoked-glass";

export type VariantOption =
  | "XS"
  | "S"
  | "M"
  | "L"
  | "XL"
  | "Standard"
  | "Collector"
  | "OS";

export interface LookIndexPin {
  code: string;
  xPercent: number;
  yPercent: number;
  label: BilingualText;
}

export interface Product {
  id: string;
  sku: string;
  figureCode: string;
  name: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  category: ProductCategory;
  price: number;
  image: string;
  edition: BilingualText;
  isLimited?: boolean;
  featured?: boolean;
  material: MaterialSwatch;
  materialLabel: BilingualText;
  dimensions: string;
  variants: Record<string, number>;
  craftNotes: BilingualText;
  ritualNotes: BilingualText;
  shippingNotes: BilingualText;
  lookIndexPin?: LookIndexPin;
}

export interface CartItem {
  productId: string;
  variant: string;
  quantity: number;
}

export type PaymentMethodId =
  | "paypal"
  | "wero"
  | "sepa"
  | "klarna"
  | "card"
  | "click-collect";

export interface DemoOrderItem {
  productId: string;
  sku: string;
  name: BilingualText;
  variant: string;
  quantity: number;
  unitPrice: number;
  image: string;
}

export interface DemoOrder {
  id: string;
  createdAt: string;
  locale: Locale;
  customerName: string;
  customerEmail: string;
  city: string;
  postalCode: string;
  paymentMethod: PaymentMethodId;
  items: DemoOrderItem[];
  subtotal: number;
  discountCode: string | null;
  discountAmount: number;
  giftWrap: boolean;
  shippingCost: number;
  total: number;
  status: "confirmed-demo";
}

export interface StoreState {
  version: number;
  locale: Locale;
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  orders: DemoOrder[];
}
