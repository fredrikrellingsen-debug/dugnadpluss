import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { hashPassword } from '@/lib/auth';
import { getProductById } from '@/lib/products';
import type {
  LeadRecord,
  OrderItem,
  OrderItemInput,
  OrderRecord,
  OrderSource,
  SellerPublic,
  SellerStats,
  SessionUser,
  Team,
  TeamDashboardData,
  UserRecord,
} from '@/types';

interface RuntimeStore {
  teams: Team[];
  users: UserRecord[];
  orders: OrderRecord[];
  leads: LeadRecord[];
}

const STORE_PATH = path.join(process.cwd(), 'data', 'runtime-store.json');

const globalForStore = globalThis as unknown as {
  __dugnadMemoryStore?: RuntimeStore;
};

function buildOrderItemsAndTotals(items: OrderItemInput[]): {
  resolvedItems: OrderItem[];
  totalRetail: number;
  totalProfit: number;
} {
  const merged = new Map<string, number>();
  for (const item of items) {
    if (item.quantity <= 0) {
      continue;
    }
    merged.set(item.productId, (merged.get(item.productId) ?? 0) + item.quantity);
  }

  if (merged.size === 0) {
    throw new Error('Bestillingen må inneholde minst én vare.');
  }

  const resolvedItems: OrderItem[] = [];
  let totalRetail = 0;
  let totalProfit = 0;

  for (const [productId, quantity] of merged.entries()) {
    const product = getProductById(productId);
    if (!product) {
      throw new Error(`Ukjent produkt valgt (${productId}).`);
    }
    resolvedItems.push({
      id: `item-${crypto.randomUUID()}`,
      productId: product.id,
      productName: product.name,
      quantity,
      retailPrice: product.retailPrice,
      profitPerUnit: product.profitPerUnit,
    });
    totalRetail += product.retailPrice * quantity;
    totalProfit += product.profitPerUnit * quantity;
  }

  return { resolvedItems, totalRetail, totalProfit };
}

function makeSeedOrder(params: {
  id: string;
  teamId: string;
  sellerId: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  deliveryNote: string;
  source: OrderSource;
  items: OrderItemInput[];
  createdAt: string;
}): OrderRecord {
  const { resolvedItems, totalRetail, totalProfit } = buildOrderItemsAndTotals(params.items);
  return {
    id: params.id,
    teamId: params.teamId,
    sellerId: params.sellerId,
    buyerName: params.buyerName,
    buyerEmail: params.buyerEmail,
    buyerPhone: params.buyerPhone,
    deliveryNote: params.deliveryNote,
    source: params.source,
    items: resolvedItems,
    totalRetail,
    totalProfit,
    createdAt: params.createdAt,
  };
}

function createSeedStore(): RuntimeStore {
  const teamId = 'team-nordstrand-g2013';
  const defaultPasswordHash = hashPassword('dugnad2026');

  const team: Team = {
    id: teamId,
    slug: 'nordstrand-g2013',
    name: 'Nordstrand G2013 Fotball',
    clubName: 'Nordstrand IF',
    goalAmount: 45000,
    description:
      'Vi samler inn penger til sommerens fotballcup og nytt treningsutstyr for hele laget.',
    createdAt: '2026-08-15T09:00:00.000Z',
  };

  const users: UserRecord[] = [
    {
      id: 'user-oliver',
      email: 'henrik@nordstrand-demo.no',
      passwordHash: defaultPasswordHash,
      role: 'LEADER',
      name: 'Henrik Solberg (Lagleder)',
      childName: 'Oliver Solberg',
      sellerSlug: 'oliver-nordstrand-g2013',
      personalMessage:
        'Hei! Jeg selger toalettpapir, sokker og nyttige hverdagsvarer for Nordstrand G2013. Tusen takk for at du støtter cupdrømmen vår!',
      teamId,
      createdAt: '2026-08-15T09:05:00.000Z',
    },
    {
      id: 'user-maja',
      email: 'maja@nordstrand-demo.no',
      passwordHash: defaultPasswordHash,
      role: 'SELLER',
      name: 'Ingrid Bakken (Majas mor)',
      childName: 'Maja Bakken',
      sellerSlug: 'maja-nordstrand-g2013',
      personalMessage:
        'Takk for at du handler gjennom min dugnadsside! Hver pakke gir gode penger rett i lagkassa til Nordstrand G2013.',
      teamId,
      createdAt: '2026-08-15T09:06:00.000Z',
    },
    {
      id: 'user-emil',
      email: 'emil@nordstrand-demo.no',
      passwordHash: defaultPasswordHash,
      role: 'SELLER',
      name: 'Thomas Lind (Emils far)',
      childName: 'Emil Lind',
      sellerSlug: 'emil-nordstrand-g2013',
      personalMessage:
        'Hei! Vi sparer til sommercup og nytt treningsutstyr. Her får du større pakninger til lavere pris enn vanlig.',
      teamId,
      createdAt: '2026-08-15T09:07:00.000Z',
    },
    {
      id: 'user-sofie',
      email: 'sofie@nordstrand-demo.no',
      passwordHash: defaultPasswordHash,
      role: 'SELLER',
      name: 'Kari Nygård (Sofies mor)',
      childName: 'Sofie Nygård',
      sellerSlug: 'sofie-nordstrand-g2013',
      personalMessage:
        'Støtt laget vårt med papir, bambussokker eller førstehjelpsutstyr. Vi leverer rett på døren så snart varene kommer!',
      teamId,
      createdAt: '2026-08-15T09:08:00.000Z',
    },
    {
      id: 'user-noah',
      email: 'noah@nordstrand-demo.no',
      passwordHash: defaultPasswordHash,
      role: 'SELLER',
      name: 'Morten Holm (Noahs far)',
      childName: 'Noah Holm',
      sellerSlug: 'noah-nordstrand-g2013',
      personalMessage:
        'Hei nabo og familie! Jeg håper du vil hjelpe meg og laget mitt å nå målet vårt til sommerens fotballcup.',
      teamId,
      createdAt: '2026-08-15T09:09:00.000Z',
    },
    {
      id: 'user-ella',
      email: 'ella@nordstrand-demo.no',
      passwordHash: defaultPasswordHash,
      role: 'SELLER',
      name: 'Silje Berg (Ellas mor)',
      childName: 'Ella Berg',
      sellerSlug: 'ella-nordstrand-g2013',
      personalMessage:
        'Kjempefint om du vil legge inn en liten bestilling her. Vi setter stor pris på all støtte til Nordstrand G2013!',
      teamId,
      createdAt: '2026-08-15T09:10:00.000Z',
    },
  ];

  // 14 realistiske bestillinger fordelt på de 6 ungene (~19 880 kr fortjeneste = ~44 % av 45 000 kr)
  const orders: OrderRecord[] = [
    makeSeedOrder({
      id: 'ord-seed-01',
      teamId,
      sellerId: 'user-oliver',
      buyerName: 'Anne-Lise Solberg',
      buyerEmail: 'annelise@nordstrand-demo.no',
      buyerPhone: '900 11 201',
      deliveryNote: 'Sett gjerne ved garasjeporten etter kl. 17.',
      source: 'WEB_LINK',
      items: [
        { productId: 'prod-nordmyk-familieballe', quantity: 4 },
        { productId: 'prod-fjordtork-kjokkenrull', quantity: 2 },
      ],
      createdAt: '2026-09-01T17:15:00.000Z',
    }),
    makeSeedOrder({
      id: 'ord-seed-02',
      teamId,
      sellerId: 'user-oliver',
      buyerName: 'Per-Arne Johansen',
      buyerEmail: '',
      buyerPhone: '900 11 202',
      deliveryNote: 'Bestilt ved dørsalg i Lambertseterveien.',
      source: 'MANUAL',
      items: [
        { productId: 'prod-nordmyk-toalettpapir', quantity: 6 },
        { productId: 'prod-varde-bambussokker', quantity: 4 },
      ],
      createdAt: '2026-09-02T18:20:00.000Z',
    }),
    makeSeedOrder({
      id: 'ord-seed-03',
      teamId,
      sellerId: 'user-oliver',
      buyerName: 'Grete Haugland',
      buyerEmail: 'grete@nordstrand-demo.no',
      buyerPhone: '900 11 203',
      deliveryNote: 'Ring på når dere kommer.',
      source: 'WEB_LINK',
      items: [
        { productId: 'prod-glod-tennposer', quantity: 5 },
        { productId: 'prod-trygghjem-brannteppe', quantity: 3 },
        { productId: 'prod-nordmyk-familieballe', quantity: 2 },
      ],
      createdAt: '2026-09-04T11:40:00.000Z',
    }),
    makeSeedOrder({
      id: 'ord-seed-04',
      teamId,
      sellerId: 'user-maja',
      buyerName: 'Bjarne Bakken',
      buyerEmail: 'bjarne@nordstrand-demo.no',
      buyerPhone: '900 11 204',
      deliveryNote: 'Sokker i str. 41–45.',
      source: 'WEB_LINK',
      items: [
        { productId: 'prod-nordmyk-familieballe', quantity: 5 },
        { productId: 'prod-varde-bambussokker', quantity: 4 },
      ],
      createdAt: '2026-09-02T14:10:00.000Z',
    }),
    makeSeedOrder({
      id: 'ord-seed-05',
      teamId,
      sellerId: 'user-maja',
      buyerName: 'Camilla Østergaard',
      buyerEmail: 'camilla@nordstrand-demo.no',
      buyerPhone: '900 11 205',
      deliveryNote: 'Leveres på Ekebergveien.',
      source: 'WEB_LINK',
      items: [
        { productId: 'prod-fjordtork-kjokkenrull', quantity: 4 },
        { productId: 'prod-tryggtur-forstehjelp', quantity: 4 },
      ],
      createdAt: '2026-09-03T19:05:00.000Z',
    }),
    makeSeedOrder({
      id: 'ord-seed-06',
      teamId,
      sellerId: 'user-maja',
      buyerName: 'Sveinung Moen',
      buyerEmail: '',
      buyerPhone: '900 11 206',
      deliveryNote: 'Kontant/Vipps avtalt ved levering.',
      source: 'MANUAL',
      items: [
        { productId: 'prod-nordmyk-toalettpapir', quantity: 6 },
        { productId: 'prod-glod-tennposer', quantity: 2 },
      ],
      createdAt: '2026-09-05T16:30:00.000Z',
    }),
    makeSeedOrder({
      id: 'ord-seed-07',
      teamId,
      sellerId: 'user-emil',
      buyerName: 'Håkon Lind',
      buyerEmail: 'hakon@nordstrand-demo.no',
      buyerPhone: '900 11 207',
      deliveryNote: '2 par sokker 36–40 og 2 par 41–45.',
      source: 'WEB_LINK',
      items: [
        { productId: 'prod-nordmyk-familieballe', quantity: 6 },
        { productId: 'prod-varde-bambussokker', quantity: 4 },
      ],
      createdAt: '2026-09-03T12:00:00.000Z',
    }),
    makeSeedOrder({
      id: 'ord-seed-08',
      teamId,
      sellerId: 'user-emil',
      buyerName: 'Maren Kristiansen',
      buyerEmail: 'maren@nordstrand-demo.no',
      buyerPhone: '900 11 208',
      deliveryNote: 'Til hytta og boden.',
      source: 'WEB_LINK',
      items: [
        { productId: 'prod-fjordtork-senterrull', quantity: 5 },
        { productId: 'prod-trygghjem-brannteppe', quantity: 4 },
      ],
      createdAt: '2026-09-06T10:25:00.000Z',
    }),
    makeSeedOrder({
      id: 'ord-seed-09',
      teamId,
      sellerId: 'user-sofie',
      buyerName: 'Tove Nygård',
      buyerEmail: 'tove@nordstrand-demo.no',
      buyerPhone: '900 11 209',
      deliveryNote: 'Kan hentes på trening.',
      source: 'WEB_LINK',
      items: [
        { productId: 'prod-fjordtork-kjokkenrull', quantity: 6 },
        { productId: 'prod-tryggtur-forstehjelp', quantity: 4 },
      ],
      createdAt: '2026-09-04T15:50:00.000Z',
    }),
    makeSeedOrder({
      id: 'ord-seed-10',
      teamId,
      sellerId: 'user-sofie',
      buyerName: 'Rune Paulsen',
      buyerEmail: '',
      buyerPhone: '900 11 210',
      deliveryNote: 'Nabo i samme oppgang.',
      source: 'MANUAL',
      items: [
        { productId: 'prod-nordmyk-toalettpapir', quantity: 5 },
        { productId: 'prod-varde-bambussokker', quantity: 6 },
      ],
      createdAt: '2026-09-07T18:10:00.000Z',
    }),
    makeSeedOrder({
      id: 'ord-seed-11',
      teamId,
      sellerId: 'user-noah',
      buyerName: 'Astrid Holm',
      buyerEmail: 'astrid@nordstrand-demo.no',
      buyerPhone: '900 11 211',
      deliveryNote: 'Takk for innsatsen, heia laget!',
      source: 'WEB_LINK',
      items: [
        { productId: 'prod-nordmyk-familieballe', quantity: 7 },
        { productId: 'prod-glod-tennposer', quantity: 3 },
      ],
      createdAt: '2026-09-05T13:15:00.000Z',
    }),
    makeSeedOrder({
      id: 'ord-seed-12',
      teamId,
      sellerId: 'user-noah',
      buyerName: 'Jonas Vik',
      buyerEmail: 'jonas@nordstrand-demo.no',
      buyerPhone: '900 11 212',
      deliveryNote: 'Senterrull til verkstedet.',
      source: 'WEB_LINK',
      items: [
        { productId: 'prod-fjordtork-senterrull', quantity: 5 },
        { productId: 'prod-varde-bambussokker', quantity: 4 },
      ],
      createdAt: '2026-09-08T09:45:00.000Z',
    }),
    makeSeedOrder({
      id: 'ord-seed-13',
      teamId,
      sellerId: 'user-ella',
      buyerName: 'Linnéa Berg',
      buyerEmail: 'linnea@nordstrand-demo.no',
      buyerPhone: '900 11 213',
      deliveryNote: 'Leveres på ettermiddagen.',
      source: 'WEB_LINK',
      items: [
        { productId: 'prod-nordmyk-toalettpapir', quantity: 6 },
        { productId: 'prod-fjordtork-kjokkenrull', quantity: 4 },
      ],
      createdAt: '2026-09-06T16:00:00.000Z',
    }),
    makeSeedOrder({
      id: 'ord-seed-14',
      teamId,
      sellerId: 'user-ella',
      buyerName: 'Anders Tangen',
      buyerEmail: '',
      buyerPhone: '900 11 214',
      deliveryNote: 'Registrert etter naborunde.',
      source: 'MANUAL',
      items: [
        { productId: 'prod-trygghjem-brannteppe', quantity: 5 },
        { productId: 'prod-tryggtur-forstehjelp', quantity: 4 },
        { productId: 'prod-varde-bambussokker', quantity: 6 },
      ],
      createdAt: '2026-09-08T17:40:00.000Z',
    }),
  ];

  return {
    teams: [team],
    users,
    orders,
    leads: [],
  };
}

function readStore(): RuntimeStore {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf8');
      const parsed = JSON.parse(raw) as Partial<RuntimeStore>;
      if (
        Array.isArray(parsed.teams) &&
        Array.isArray(parsed.users) &&
        Array.isArray(parsed.orders) &&
        Array.isArray(parsed.leads)
      ) {
        const store: RuntimeStore = {
          teams: parsed.teams,
          users: parsed.users,
          orders: parsed.orders,
          leads: parsed.leads,
        };
        globalForStore.__dugnadMemoryStore = store;
        return store;
      }
    }
  } catch {
    // Fall back to memory store if disk read fails
  }

  if (globalForStore.__dugnadMemoryStore) {
    return globalForStore.__dugnadMemoryStore;
  }

  const seeded = createSeedStore();
  globalForStore.__dugnadMemoryStore = seeded;
  writeStore(seeded);
  return seeded;
}

function writeStore(store: RuntimeStore): void {
  globalForStore.__dugnadMemoryStore = store;
  try {
    const dir = path.dirname(STORE_PATH);
    fs.mkdirSync(dir, { recursive: true });
    const tmpPath = `${STORE_PATH}.${process.pid}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf8');
    fs.renameSync(tmpPath, STORE_PATH);
  } catch {
    // Graceful fallback: memory store remains updated if filesystem is read-only
  }
}

export function toSellerPublic(user: UserRecord): SellerPublic {
  return {
    id: user.id,
    role: user.role,
    name: user.name,
    childName: user.childName,
    sellerSlug: user.sellerSlug,
    personalMessage: user.personalMessage,
    teamId: user.teamId,
    createdAt: user.createdAt,
  };
}

export function toSessionUser(user: UserRecord): SessionUser {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
    childName: user.childName,
    sellerSlug: user.sellerSlug,
    teamId: user.teamId,
  };
}

function slugifySegment(value: string): string {
  const normalized = value
    .toLowerCase()
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'o')
    .replace(/å/g, 'a')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return normalized || 'deltaker';
}

export function getTeamBySlug(slug: string): Team | null {
  const store = readStore();
  return store.teams.find((t) => t.slug === slug) ?? null;
}

export function getTeamById(id: string): Team | null {
  const store = readStore();
  return store.teams.find((t) => t.id === id) ?? null;
}

export function getAllTeams(): Team[] {
  const store = readStore();
  return [...store.teams];
}

export function getUserByEmail(email: string): UserRecord | null {
  const normalized = email.trim().toLowerCase();
  const store = readStore();
  return store.users.find((u) => u.email.toLowerCase() === normalized) ?? null;
}

export function getUserById(id: string): UserRecord | null {
  const store = readStore();
  return store.users.find((u) => u.id === id) ?? null;
}

export function getAllPublicSellers(): SellerPublic[] {
  const store = readStore();
  return store.users.map(toSellerPublic);
}

export function getOrdersForSeller(sellerId: string): OrderRecord[] {
  const store = readStore();
  return store.orders
    .filter((o) => o.sellerId === sellerId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getOrdersForTeam(teamId: string): OrderRecord[] {
  const store = readStore();
  return store.orders
    .filter((o) => o.teamId === teamId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getTeamDashboard(teamId: string): TeamDashboardData | null {
  const store = readStore();
  const team = store.teams.find((t) => t.id === teamId);
  if (!team) {
    return null;
  }

  const teamUsers = store.users.filter((u) => u.teamId === teamId);
  const teamOrders = store.orders.filter((o) => o.teamId === teamId);

  let totalRetail = 0;
  let totalProfit = 0;
  let totalPacks = 0;

  const perSellerMap = new Map<
    string,
    { totalRetail: number; totalProfit: number; totalPacks: number; orderCount: number }
  >();

  for (const order of teamOrders) {
    totalRetail += order.totalRetail;
    totalProfit += order.totalProfit;
    const orderPacks = order.items.reduce((sum, item) => sum + item.quantity, 0);
    totalPacks += orderPacks;

    const existing = perSellerMap.get(order.sellerId) ?? {
      totalRetail: 0,
      totalProfit: 0,
      totalPacks: 0,
      orderCount: 0,
    };
    existing.totalRetail += order.totalRetail;
    existing.totalProfit += order.totalProfit;
    existing.totalPacks += orderPacks;
    existing.orderCount += 1;
    perSellerMap.set(order.sellerId, existing);
  }

  const sellers: SellerStats[] = teamUsers
    .map((user) => {
      const agg = perSellerMap.get(user.id) ?? {
        totalRetail: 0,
        totalProfit: 0,
        totalPacks: 0,
        orderCount: 0,
      };
      return {
        seller: toSellerPublic(user),
        totalRetail: agg.totalRetail,
        totalProfit: agg.totalProfit,
        totalPacks: agg.totalPacks,
        orderCount: agg.orderCount,
        shareOfTeamProfitPercent:
          totalProfit > 0 ? Math.round((agg.totalProfit / totalProfit) * 100) : 0,
      };
    })
    .sort((a, b) => {
      if (b.totalProfit !== a.totalProfit) {
        return b.totalProfit - a.totalProfit;
      }
      return a.seller.childName.localeCompare(b.seller.childName, 'nb');
    });

  const progressPercent =
    team.goalAmount > 0 ? Math.round((totalProfit / team.goalAmount) * 100) : 0;

  return {
    team,
    totalRetail,
    totalProfit,
    totalPacks,
    orderCount: teamOrders.length,
    progressPercent,
    sellers,
  };
}

export function getSellerBySlug(slug: string): {
  seller: SellerPublic;
  team: Team;
  stats: SellerStats;
  teamDashboard: TeamDashboardData;
} | null {
  const store = readStore();
  const user = store.users.find((u) => u.sellerSlug === slug);
  if (!user) {
    return null;
  }

  const teamDashboard = getTeamDashboard(user.teamId);
  if (!teamDashboard) {
    return null;
  }

  const stats = teamDashboard.sellers.find((s) => s.seller.id === user.id);
  if (!stats) {
    return null;
  }

  return {
    seller: toSellerPublic(user),
    team: teamDashboard.team,
    stats,
    teamDashboard,
  };
}

export function createOrder(input: {
  teamId: string;
  sellerId: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  deliveryNote: string;
  source: OrderSource;
  items: OrderItemInput[];
}): OrderRecord {
  const store = readStore();
  const team = store.teams.find((t) => t.id === input.teamId);
  if (!team) {
    throw new Error('Laget finnes ikke.');
  }
  const seller = store.users.find(
    (u) => u.id === input.sellerId && u.teamId === input.teamId
  );
  if (!seller) {
    throw new Error('Selgeren tilhører ikke dette laget.');
  }

  const { resolvedItems, totalRetail, totalProfit } = buildOrderItemsAndTotals(input.items);

  const order: OrderRecord = {
    id: `ord-${crypto.randomUUID()}`,
    teamId: team.id,
    sellerId: seller.id,
    buyerName: input.buyerName,
    buyerEmail: input.buyerEmail,
    buyerPhone: input.buyerPhone,
    deliveryNote: input.deliveryNote,
    source: input.source,
    items: resolvedItems,
    totalRetail,
    totalProfit,
    createdAt: new Date().toISOString(),
  };

  store.orders.push(order);
  writeStore(store);
  return order;
}

export function createSeller(
  teamId: string,
  input: {
    childName: string;
    name: string;
    email: string;
    password: string;
    personalMessage?: string;
  }
): SellerPublic {
  const store = readStore();
  const team = store.teams.find((t) => t.id === teamId);
  if (!team) {
    throw new Error('Laget finnes ikke.');
  }

  const normalizedEmail = input.email.trim().toLowerCase();
  if (store.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    throw new Error('EMAIL_EXISTS');
  }

  const firstName = input.childName.trim().split(/\s+/)[0] ?? input.childName;
  const baseSlug = `${slugifySegment(firstName)}-${team.slug}`;
  let candidateSlug = baseSlug;
  let suffix = 2;
  while (store.users.some((u) => u.sellerSlug === candidateSlug)) {
    candidateSlug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  const personalMessage =
    input.personalMessage && input.personalMessage.trim().length > 0
      ? input.personalMessage.trim()
      : `Hei! Jeg heter ${input.childName} og selger nyttige hverdagsvarer til inntekt for ${team.name}. Tusen takk for støtten!`;

  const newUser: UserRecord = {
    id: `user-${crypto.randomUUID()}`,
    email: normalizedEmail,
    passwordHash: hashPassword(input.password),
    role: 'SELLER',
    name: input.name,
    childName: input.childName,
    sellerSlug: candidateSlug,
    personalMessage,
    teamId: team.id,
    createdAt: new Date().toISOString(),
  };

  store.users.push(newUser);
  writeStore(store);
  return toSellerPublic(newUser);
}

export function updateTeamGoal(teamId: string, goalAmount: number): Team {
  const store = readStore();
  const team = store.teams.find((t) => t.id === teamId);
  if (!team) {
    throw new Error('Laget finnes ikke.');
  }

  team.goalAmount = Math.round(goalAmount);
  writeStore(store);
  return { ...team };
}

export function createLead(input: {
  teamName: string;
  contactName: string;
  email: string;
  phone: string;
  memberCount: number;
  goalAmount: number;
  message: string;
}): LeadRecord {
  const store = readStore();
  const lead: LeadRecord = {
    id: `lead-${crypto.randomUUID()}`,
    teamName: input.teamName,
    contactName: input.contactName,
    email: input.email.trim().toLowerCase(),
    phone: input.phone,
    memberCount: input.memberCount,
    goalAmount: input.goalAmount,
    message: input.message,
    createdAt: new Date().toISOString(),
  };

  store.leads.push(lead);
  writeStore(store);
  return lead;
}
