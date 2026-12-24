export interface ApiErrorBody {
  error: string
}

export interface Brand {
  id?: number
  slug: string
  name: string
  productCount?: number
}

export interface Category {
  id: number
  slug: string
  name: string
  gender: string | null
  children?: Category[]
}

export interface Sport {
  slug: string
  name: string
}

export interface ProductVariant {
  id: number
  color: string
  size: string
  stock: number
}

export interface ProductImage {
  url: string
  sortOrder: number
}

export interface Product {
  id: number
  sku: string
  slug: string
  name: string
  brand: string
  brandSlug: string
  categoryId: number
  categorySlug: string
  categoryName: string
  sportId: number | null
  sportSlug: string | null
  sportName: string | null
  description: string
  priceKurus: number
  compareAtKurus: number | null
  priceLabel: string
  compareAtLabel: string | null
  discountPercent: number | null
  rating: number
  reviewCount: number
  gender: string | null
  isNew: boolean
  isDeal: boolean
  freeStorePickup: boolean
  imageUrl: string
}

export interface ProductDetail extends Product {
  variants: ProductVariant[]
  images: ProductImage[]
  related: Product[]
  colors: string[]
  sizes: string[]
}

export interface ProductListResponse {
  items: Product[]
  page: number
  pageSize: number
  total: number
  totalPages: number
}

export interface FacetOption {
  slug: string
  name?: string
  count: number
}

export interface FilterResponse {
  brands: FacetOption[]
  genders: FacetOption[]
  colors: FacetOption[]
  sports: FacetOption[]
  sizes: FacetOption[]
  categories: FacetOption[]
  price: { min: number; max: number }
}

export interface HomeSection {
  id: string
  title: string
  products: Product[]
}

export interface HomeResponse {
  sections: HomeSection[]
  services: Array<{ title: string; to: string }>
}

export interface Store {
  id: number
  slug: string
  name: string
  city: string
  district: string
  address: string
  phone: string | null
  lat: number | null
  lng: number | null
  hours: string
  services: string[]
}

export interface CmsPage {
  slug: string
  title: string
  body: string
  section: string
}

export interface CmsIndexItem {
  slug: string
  title: string
}

export type CmsIndex = Record<string, CmsIndexItem[]>

export interface UserProfile {
  uid: string
  email: string
  firstName: string
  lastName: string
  phone: string
}

export interface CartItem {
  id: string
  variantId: number
  productId: number
  slug: string
  name: string
  brand: string
  color: string
  size: string
  quantity: number
  priceKurus: number
  priceLabel: string
  imageUrl: string
  stock: number
}

export interface CartState {
  items: CartItem[]
  itemCount: number
  subtotalKurus: number
  subtotalLabel: string
}

export interface Address {
  id: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  line1: string
  isDefault: boolean
}

export interface OrderItem {
  productId: number
  variantId: number
  productName: string
  color: string
  size: string
  unitPriceKurus: number
  quantity: number
}

export interface Order {
  id: string
  orderNumber: string
  userId: string | null
  status: string
  deliveryType: 'home' | 'store'
  paymentMethod: string
  subtotalKurus: number
  shippingKurus: number
  totalKurus: number
  totalLabel: string
  shippingAddress: Omit<Address, 'id' | 'title' | 'isDefault'> | null
  storeId: number | null
  items: OrderItem[]
  createdAt: string
}

export interface Review {
  id: string
  productId: number
  productSlug: string
  userId: string
  author: string
  rating: number
  title: string
  body: string
  createdAt: string
}

export interface FavoriteItem {
  productId: number
  slug: string
  name: string
  imageUrl: string
  priceLabel: string
}

export interface ToastMessage {
  id: string
  text: string
  tone: 'info' | 'success' | 'error'
}

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload extends LoginPayload {
  firstName: string
  lastName: string
  phone: string
}
