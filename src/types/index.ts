export type ProductCategory = 'Papir' | 'Sokker' | 'Hjem & Sikkerhet';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  packSize: string;
  retailPrice: number;
  costPrice: number;
  profitPerUnit: number;
  valueHighlight: string;
  description: string;
  image: string;
  featured: boolean;
}

export interface Team {
  id: string;
  slug: string;
  name: string;
  clubName: string;
  goalAmount: number;
  description: string;
  createdAt: string;
}

export type UserRole = 'LEADER' | 'SELLER';

export interface UserRecord {
  id: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  name: string;
  childName: string;
  sellerSlug: string;
  personalMessage: string;
  teamId: string;
  createdAt: string;
}

export interface SellerPublic {
  id: string;
  role: UserRole;
  name: string;
  childName: string;
  sellerSlug: string;
  personalMessage: string;
  teamId: string;
  createdAt: string;
}

export interface SessionUser {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  childName: string;
  sellerSlug: string;
  teamId: string;
}

export type OrderSource = 'WEB_LINK' | 'MANUAL';

export interface OrderItemInput {
  productId: string;
  quantity: number;
}

export interface OrderItem {
  id?: string;
  productId: string;
  productName?: string;
  quantity: number;
  retailPrice: number;
  profitPerUnit: number;
}

export interface OrderRecord {
  id: string;
  teamId: string;
  sellerId: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  deliveryNote: string;
  source: OrderSource;
  items: OrderItem[];
  totalRetail: number;
  totalProfit: number;
  createdAt: string;
}

export interface LeadRecord {
  id: string;
  teamName: string;
  contactName: string;
  email: string;
  phone: string;
  memberCount: number;
  goalAmount: number;
  message: string;
  createdAt: string;
}

export interface SellerStats {
  seller: SellerPublic;
  totalRetail: number;
  totalProfit: number;
  totalPacks: number;
  orderCount: number;
  shareOfTeamProfitPercent: number;
}

export interface TeamDashboardData {
  team: Team;
  totalRetail: number;
  totalProfit: number;
  totalPacks: number;
  orderCount: number;
  progressPercent: number;
  sellers: SellerStats[];
}
