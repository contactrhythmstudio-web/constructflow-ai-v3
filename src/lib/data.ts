// Centralized sample data for ConstructFlow AI prototype
// Designed to feel like a real product with believable construction industry figures.

export type ProjectStatus =
  | "planning"
  | "in_progress"
  | "on_hold"
  | "completed"
  | "delayed";

export type POStatus =
  | "draft"
  | "pending_approval"
  | "approved"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface Project {
  id: number;
  code: string;
  name: string;
  client: string;
  location: string;
  manager: string;
  contractValue: number;
  spent: number;
  completion: number;
  status: ProjectStatus;
  startDate: string;
  endDate: string;
  category: string;
  description: string;
  workers: number;
}

export const projects: Project[] = [
  {
    id: 1,
    code: "PRJ-2024-001",
    name: "Riyadh Metro Extension — Phase 4",
    client: "Royal Commission for Riyadh City",
    location: "Riyadh, Saudi Arabia",
    manager: "Khalid Al-Mansoori",
    contractValue: 184_500_000,
    spent: 102_350_000,
    completion: 62,
    status: "in_progress",
    startDate: "2024-02-15",
    endDate: "2026-08-30",
    category: "Infrastructure",
    description:
      "Extension of metro line 4 with 6 new stations and 14km of elevated track connecting the financial district to King Khalid International Airport.",
    workers: 1240,
  },
  {
    id: 2,
    code: "PRJ-2024-002",
    name: "Marina Heights Residential Tower",
    client: "Emaar Properties",
    location: "Dubai Marina, UAE",
    manager: "Sarah Chen",
    contractValue: 92_300_000,
    spent: 41_800_000,
    completion: 47,
    status: "in_progress",
    startDate: "2024-05-01",
    endDate: "2026-03-15",
    category: "Residential",
    description:
      "A 64-story luxury residential tower featuring 412 units, three-level underground parking, and a rooftop sky garden.",
    workers: 580,
  },
  {
    id: 3,
    code: "PRJ-2024-003",
    name: "NEOM The Line — Section B",
    client: "NEOM Company",
    location: "Tabuk, Saudi Arabia",
    manager: "Omar Rashid",
    contractValue: 412_000_000,
    spent: 87_500_000,
    completion: 18,
    status: "in_progress",
    startDate: "2024-09-10",
    endDate: "2028-12-31",
    category: "Mega Project",
    description:
      "Modular construction of 2.4km mirrored linear city section including structural steel framing, smart infrastructure, and renewable energy systems.",
    workers: 2150,
  },
  {
    id: 4,
    code: "PRJ-2023-014",
    name: "Al Maryah Central Mall Expansion",
    client: "Mubadala Investment Company",
    location: "Abu Dhabi, UAE",
    manager: "James Whitaker",
    contractValue: 67_800_000,
    spent: 65_900_000,
    completion: 96,
    status: "in_progress",
    startDate: "2023-03-20",
    endDate: "2025-11-30",
    category: "Commercial",
    description:
      "Expansion of premium retail complex adding 45,000 sqm of leasable space, a new food court, and an entertainment level.",
    workers: 320,
  },
  {
    id: 5,
    code: "PRJ-2024-007",
    name: "Qatar National Library — Annex",
    client: "Qatar Foundation",
    location: "Doha, Qatar",
    manager: "Layla Hassan",
    contractValue: 38_200_000,
    spent: 8_400_000,
    completion: 24,
    status: "in_progress",
    startDate: "2024-08-05",
    endDate: "2026-06-30",
    category: "Institutional",
    description:
      "Construction of a 22,000 sqm archival annex with climate-controlled storage, digital media labs, and a 400-seat auditorium.",
    workers: 180,
  },
  {
    id: 6,
    code: "PRJ-2023-009",
    name: "Jeddah Tower Podium & Foundations",
    client: "Jeddah Economic Company",
    location: "Jeddah, Saudi Arabia",
    manager: "Mohammed Al-Otaibi",
    contractValue: 156_000_000,
    spent: 156_000_000,
    completion: 100,
    status: "completed",
    startDate: "2022-01-15",
    endDate: "2024-12-20",
    category: "Mega Project",
    description:
      "Foundation works and podium construction for the world's first 1km-tall skyscraper. Completed one month ahead of schedule.",
    workers: 0,
  },
  {
    id: 7,
    code: "PRJ-2024-011",
    name: "Solaris Data Center — Phase 1",
    client: "G42 Cloud",
    location: "Abu Dhabi, UAE",
    manager: "Priya Iyer",
    contractValue: 84_500_000,
    spent: 12_200_000,
    completion: 15,
    status: "delayed",
    startDate: "2024-06-12",
    endDate: "2026-02-28",
    category: "Industrial",
    description:
      "Tier-IV hyperscale data center campus with 120MW capacity, liquid cooling infrastructure, and on-site solar generation.",
    workers: 240,
  },
  {
    id: 8,
    code: "PRJ-2024-015",
    name: "Cairo Monorail — Depot Complex",
    client: "National Authority for Tunnels",
    location: "Cairo, Egypt",
    manager: "Ahmed El-Sayed",
    contractValue: 54_700_000,
    spent: 6_100_000,
    completion: 9,
    status: "planning",
    startDate: "2025-01-10",
    endDate: "2026-12-15",
    category: "Infrastructure",
    description:
      "Design-build of operations and maintenance depot for Cairo's new monorail system including 8km of guideway and 4 maintenance bays.",
    workers: 60,
  },
];

export const statusMeta: Record<
  ProjectStatus,
  { label: string; bg: string; text: string; dot: string }
> = {
  in_progress: {
    label: "In Progress",
    bg: "bg-[#EEF2FF]",
    text: "text-[#1E3A8A]",
    dot: "bg-[#1E3A8A]",
  },
  planning: {
    label: "Planning",
    bg: "bg-[#FEF3C7]",
    text: "text-[#92400E]",
    dot: "bg-[#F59E0B]",
  },
  on_hold: {
    label: "On Hold",
    bg: "bg-slate-100",
    text: "text-slate-700",
    dot: "bg-slate-500",
  },
  completed: {
    label: "Completed",
    bg: "bg-[#F0FDF4]",
    text: "text-[#166534]",
    dot: "bg-[#22C55E]",
  },
  delayed: {
    label: "Delayed",
    bg: "bg-[#FEF2F2]",
    text: "text-[#991B1B]",
    dot: "bg-[#DC2626]",
  },
};

export const poStatusMeta: Record<
  POStatus,
  { label: string; bg: string; text: string }
> = {
  draft: { label: "Draft", bg: "bg-slate-100", text: "text-slate-700" },
  pending_approval: {
    label: "Pending Approval",
    bg: "bg-[#FEF3C7]",
    text: "text-[#92400E]",
  },
  approved: {
    label: "Approved",
    bg: "bg-[#EEF2FF]",
    text: "text-[#1E3A8A]",
  },
  shipped: {
    label: "Shipped",
    bg: "bg-[#FFF7ED]",
    text: "text-[#9A3412]",
  },
  delivered: {
    label: "Delivered",
    bg: "bg-[#F0FDF4]",
    text: "text-[#166534]",
  },
  cancelled: {
    label: "Cancelled",
    bg: "bg-[#FEF2F2]",
    text: "text-[#991B1B]",
  },
};

// BOQ items
export interface BOQItem {
  id: number;
  projectId: number;
  category: string;
  item: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  supplier?: string;
  approved: boolean;
  revision: number;
}

export const boqItems: BOQItem[] = [
  // Riyadh Metro Extension
  {
    id: 1,
    projectId: 1,
    category: "Concrete & Cement",
    item: "C50/60 Ready-mix Concrete",
    unit: "m³",
    quantity: 28400,
    unitPrice: 142,
    supplier: "Saudi Readymix",
    approved: true,
    revision: 2,
  },
  {
    id: 2,
    projectId: 1,
    category: "Concrete & Cement",
    item: "Reinforcement Steel Bar 16mm",
    unit: "ton",
    quantity: 1840,
    unitPrice: 845,
    supplier: "Hadeed (SABIC)",
    approved: true,
    revision: 2,
  },
  {
    id: 3,
    projectId: 1,
    category: "Steel & Metals",
    item: "Structural Steel Sections",
    unit: "ton",
    quantity: 6200,
    unitPrice: 1320,
    supplier: "Zamil Steel",
    approved: true,
    revision: 1,
  },
  {
    id: 4,
    projectId: 1,
    category: "Electrical",
    item: "HV Power Cables 33kV",
    unit: "m",
    quantity: 14200,
    unitPrice: 38.5,
    supplier: "Nexans KSA",
    approved: false,
    revision: 1,
  },
  {
    id: 5,
    projectId: 1,
    category: "MEP Systems",
    item: "HVAC Chillers 800kW",
    unit: "unit",
    quantity: 28,
    unitPrice: 84500,
    supplier: "Carrier Middle East",
    approved: true,
    revision: 3,
  },
  {
    id: 6,
    projectId: 1,
    category: "Finishes",
    item: "Granite Cladding Panels",
    unit: "m²",
    quantity: 8400,
    unitPrice: 215,
    supplier: "Stonecrete LLC",
    approved: false,
    revision: 1,
  },
  {
    id: 7,
    projectId: 1,
    category: "Safety",
    item: "Edge Protection System",
    unit: "set",
    quantity: 64,
    unitPrice: 1850,
    supplier: "Combisafe",
    approved: true,
    revision: 1,
  },
  // Marina Heights
  {
    id: 8,
    projectId: 2,
    category: "Concrete & Cement",
    item: "C40/50 Self-Compacting Concrete",
    unit: "m³",
    quantity: 18600,
    unitPrice: 156,
    supplier: "Unibeton Ready Mix",
    approved: true,
    revision: 1,
  },
  {
    id: 9,
    projectId: 2,
    category: "Steel & Metals",
    item: "Post-Tensioning Cables",
    unit: "ton",
    quantity: 380,
    unitPrice: 2850,
    supplier: "VSL Middle East",
    approved: true,
    revision: 2,
  },
  {
    id: 10,
    projectId: 2,
    category: "Facade",
    item: "Unitized Curtain Wall",
    unit: "m²",
    quantity: 22000,
    unitPrice: 580,
    supplier: "Alumil S.A.",
    approved: false,
    revision: 1,
  },
  {
    id: 11,
    projectId: 2,
    category: "Interior",
    item: "Italian Porcelain Tiles 600x600",
    unit: "m²",
    quantity: 18500,
    unitPrice: 42,
    supplier: "RAK Ceramics",
    approved: true,
    revision: 1,
  },
  {
    id: 12,
    projectId: 2,
    category: "MEP Systems",
    item: "VRF Air Conditioning Units",
    unit: "unit",
    quantity: 412,
    unitPrice: 4800,
    supplier: "Daikin Middle East",
    approved: true,
    revision: 1,
  },
];

export const boqCategories = [
  "Concrete & Cement",
  "Steel & Metals",
  "MEP Systems",
  "Electrical",
  "Facade",
  "Finishes",
  "Interior",
  "Safety",
  "Earthworks",
  "Landscaping",
];

// Suppliers
export interface Supplier {
  id: number;
  name: string;
  category: string;
  rating: number;
  leadTime: number;
  onTime: number;
  contact: string;
  email: string;
  phone: string;
  location: string;
  totalOrders: number;
  totalValue: number;
  documents: number;
  yearsActive: number;
}

export const suppliers: Supplier[] = [
  {
    id: 1,
    name: "Saudi Readymix Concrete Co.",
    category: "Concrete & Cement",
    rating: 4.8,
    leadTime: 3,
    onTime: 98,
    contact: "Faisal Al-Dosari",
    email: "f.aldosari@saudireadymix.com",
    phone: "+966 11 265 4400",
    location: "Riyadh, KSA",
    totalOrders: 142,
    totalValue: 28_400_000,
    documents: 24,
    yearsActive: 18,
  },
  {
    id: 2,
    name: "Hadeed (SABIC Affiliate)",
    category: "Steel & Metals",
    rating: 4.6,
    leadTime: 14,
    onTime: 94,
    contact: "Khalid Al-Ghamdi",
    email: "kghamdi@hadeed.com.sa",
    phone: "+966 13 833 1100",
    location: "Jubail, KSA",
    totalOrders: 86,
    totalValue: 42_100_000,
    documents: 18,
    yearsActive: 26,
  },
  {
    id: 3,
    name: "Zamil Steel Construction",
    category: "Steel & Metals",
    rating: 4.7,
    leadTime: 21,
    onTime: 92,
    contact: "Mohammed Al-Zamil",
    email: "m.alzamil@zamilsteel.com",
    phone: "+966 13 847 2200",
    location: "Dammam, KSA",
    totalOrders: 64,
    totalValue: 38_900_000,
    documents: 32,
    yearsActive: 31,
  },
  {
    id: 4,
    name: "Carrier Middle East",
    category: "MEP Systems",
    rating: 4.5,
    leadTime: 28,
    onTime: 89,
    contact: "Rania Khoury",
    email: "r.khoury@carrier.com",
    phone: "+971 4 815 7700",
    location: "Dubai, UAE",
    totalOrders: 38,
    totalValue: 14_200_000,
    documents: 12,
    yearsActive: 22,
  },
  {
    id: 5,
    name: "Unibeton Ready Mix",
    category: "Concrete & Cement",
    rating: 4.4,
    leadTime: 4,
    onTime: 96,
    contact: "Tariq Mahmood",
    email: "t.mahmood@unibeton.ae",
    phone: "+971 4 885 5500",
    location: "Dubai, UAE",
    totalOrders: 124,
    totalValue: 19_800_000,
    documents: 16,
    yearsActive: 24,
  },
  {
    id: 6,
    name: "VSL Middle East",
    category: "Steel & Metals",
    rating: 4.9,
    leadTime: 35,
    onTime: 97,
    contact: "Stefano Bianchi",
    email: "s.bianchi@vsl.com",
    phone: "+971 4 282 9900",
    location: "Dubai, UAE",
    totalOrders: 28,
    totalValue: 8_900_000,
    documents: 8,
    yearsActive: 19,
  },
  {
    id: 7,
    name: "Alumil S.A.",
    category: "Facade",
    rating: 4.3,
    leadTime: 42,
    onTime: 84,
    contact: "Nikos Papadopoulos",
    email: "n.papadopoulos@alumil.com",
    phone: "+30 23 108 1300",
    location: "Thessaloniki, Greece",
    totalOrders: 18,
    totalValue: 12_400_000,
    documents: 14,
    yearsActive: 28,
  },
  {
    id: 8,
    name: "RAK Ceramics PJSC",
    category: "Finishes",
    rating: 4.6,
    leadTime: 18,
    onTime: 95,
    contact: "Abdallah Massaad",
    email: "a.massaad@rakceramics.com",
    phone: "+971 7 244 5588",
    location: "Ras Al Khaimah, UAE",
    totalOrders: 92,
    totalValue: 6_400_000,
    documents: 22,
    yearsActive: 35,
  },
  {
    id: 9,
    name: "Nexans KSA",
    category: "Electrical",
    rating: 4.2,
    leadTime: 24,
    onTime: 88,
    contact: "Olivier Renard",
    email: "o.renard@nexans.com",
    phone: "+966 11 460 7700",
    location: "Riyadh, KSA",
    totalOrders: 42,
    totalValue: 5_200_000,
    documents: 10,
    yearsActive: 16,
  },
  {
    id: 10,
    name: "Daikin Middle East",
    category: "MEP Systems",
    rating: 4.7,
    leadTime: 30,
    onTime: 93,
    contact: "Hiroshi Tanaka",
    email: "h.tanaka@daikinmea.com",
    phone: "+971 4 704 8500",
    location: "Dubai, UAE",
    totalOrders: 56,
    totalValue: 11_300_000,
    documents: 18,
    yearsActive: 21,
  },
  {
    id: 11,
    name: "Stonecrete LLC",
    category: "Finishes",
    rating: 4.1,
    leadTime: 25,
    onTime: 82,
    contact: "Aisha Al-Hammadi",
    email: "a.hammadi@stonecrete.ae",
    phone: "+971 2 554 8800",
    location: "Abu Dhabi, UAE",
    totalOrders: 24,
    totalValue: 3_800_000,
    documents: 6,
    yearsActive: 12,
  },
  {
    id: 12,
    name: "Combisafe International",
    category: "Safety",
    rating: 4.8,
    leadTime: 7,
    onTime: 99,
    contact: "Lars Eriksson",
    email: "l.eriksson@combisafe.com",
    phone: "+46 8 550 8800",
    location: "Stockholm, Sweden",
    totalOrders: 78,
    totalValue: 4_100_000,
    documents: 9,
    yearsActive: 33,
  },
];

// Purchase Orders
export interface PurchaseOrder {
  id: number;
  code: string;
  projectId: number;
  supplierId: number;
  status: POStatus;
  total: number;
  createdAt: string;
  expectedDelivery: string;
  items: number;
}

export const purchaseOrders: PurchaseOrder[] = [
  {
    id: 1,
    code: "PO-2025-0042",
    projectId: 1,
    supplierId: 1,
    status: "shipped",
    total: 480_500,
    createdAt: "2025-01-12",
    expectedDelivery: "2025-02-08",
    items: 8,
  },
  {
    id: 2,
    code: "PO-2025-0043",
    projectId: 1,
    supplierId: 2,
    status: "pending_approval",
    total: 1_245_000,
    createdAt: "2025-01-15",
    expectedDelivery: "2025-02-20",
    items: 12,
  },
  {
    id: 3,
    code: "PO-2025-0044",
    projectId: 2,
    supplierId: 5,
    status: "approved",
    total: 685_200,
    createdAt: "2025-01-18",
    expectedDelivery: "2025-02-04",
    items: 6,
  },
  {
    id: 4,
    code: "PO-2025-0045",
    projectId: 1,
    supplierId: 3,
    status: "delivered",
    total: 2_120_000,
    createdAt: "2024-12-22",
    expectedDelivery: "2025-01-20",
    items: 14,
  },
  {
    id: 5,
    code: "PO-2025-0046",
    projectId: 3,
    supplierId: 10,
    status: "draft",
    total: 920_000,
    createdAt: "2025-01-22",
    expectedDelivery: "2025-03-15",
    items: 9,
  },
  {
    id: 6,
    code: "PO-2025-0047",
    projectId: 2,
    supplierId: 7,
    status: "pending_approval",
    total: 3_440_000,
    createdAt: "2025-01-24",
    expectedDelivery: "2025-04-10",
    items: 22,
  },
  {
    id: 7,
    code: "PO-2025-0048",
    projectId: 4,
    supplierId: 8,
    status: "shipped",
    total: 245_800,
    createdAt: "2025-01-08",
    expectedDelivery: "2025-02-01",
    items: 4,
  },
  {
    id: 8,
    code: "PO-2025-0049",
    projectId: 1,
    supplierId: 4,
    status: "approved",
    total: 1_680_000,
    createdAt: "2025-01-20",
    expectedDelivery: "2025-03-05",
    items: 16,
  },
  {
    id: 9,
    code: "PO-2025-0050",
    projectId: 5,
    supplierId: 6,
    status: "pending_approval",
    total: 540_000,
    createdAt: "2025-01-26",
    expectedDelivery: "2025-03-22",
    items: 5,
  },
  {
    id: 10,
    code: "PO-2025-0051",
    projectId: 2,
    supplierId: 12,
    status: "delivered",
    total: 186_000,
    createdAt: "2024-12-30",
    expectedDelivery: "2025-01-18",
    items: 3,
  },
  {
    id: 11,
    code: "PO-2025-0052",
    projectId: 3,
    supplierId: 2,
    status: "shipped",
    total: 1_980_000,
    createdAt: "2025-01-10",
    expectedDelivery: "2025-02-14",
    items: 11,
  },
  {
    id: 12,
    code: "PO-2025-0053",
    projectId: 7,
    supplierId: 9,
    status: "cancelled",
    total: 320_000,
    createdAt: "2025-01-05",
    expectedDelivery: "2025-02-10",
    items: 4,
  },
];

// Warehouse inventory
export interface InventoryItem {
  id: number;
  sku: string;
  name: string;
  category: string;
  warehouse: string;
  quantity: number;
  minStock: number;
  unit: string;
  unitCost: number;
}

export const inventory: InventoryItem[] = [
  {
    id: 1,
    sku: "STL-RB-16",
    name: "Reinforcement Bar 16mm",
    category: "Steel & Metals",
    warehouse: "WH-RUH-01",
    quantity: 480,
    minStock: 200,
    unit: "ton",
    unitCost: 845,
  },
  {
    id: 2,
    sku: "STL-RB-20",
    name: "Reinforcement Bar 20mm",
    category: "Steel & Metals",
    warehouse: "WH-RUH-01",
    quantity: 145,
    minStock: 180,
    unit: "ton",
    unitCost: 870,
  },
  {
    id: 3,
    sku: "CEM-OPC-50",
    name: "Portland Cement OPC 50kg",
    category: "Concrete & Cement",
    warehouse: "WH-RUH-01",
    quantity: 8400,
    minStock: 3000,
    unit: "bag",
    unitCost: 9.8,
  },
  {
    id: 4,
    sku: "AGG-20MM",
    name: "Crushed Aggregate 20mm",
    category: "Concrete & Cement",
    warehouse: "WH-RUH-02",
    quantity: 1820,
    minStock: 800,
    unit: "ton",
    unitCost: 24,
  },
  {
    id: 5,
    sku: "BLK-HCB-20",
    name: "Hollow Concrete Block 20cm",
    category: "Masonry",
    warehouse: "WH-DXB-01",
    quantity: 12400,
    minStock: 5000,
    unit: "pcs",
    unitCost: 2.4,
  },
  {
    id: 6,
    sku: "CBL-HV-33KV",
    name: "HV Power Cable 33kV",
    category: "Electrical",
    warehouse: "WH-DXB-01",
    quantity: 4200,
    minStock: 2500,
    unit: "m",
    unitCost: 38.5,
  },
  {
    id: 7,
    sku: "PIP-PVC-4",
    name: "PVC Pipe 4 inch",
    category: "Plumbing",
    warehouse: "WH-DXB-02",
    quantity: 680,
    minStock: 800,
    unit: "m",
    unitCost: 12.4,
  },
  {
    id: 8,
    sku: "PNT-INT-20L",
    name: "Interior Emulsion Paint 20L",
    category: "Finishes",
    warehouse: "WH-DXB-02",
    quantity: 240,
    minStock: 120,
    unit: "pail",
    unitCost: 86,
  },
  {
    id: 9,
    sku: "PLY-18MM",
    name: "Plywood Sheet 18mm 4x8",
    category: "Formwork",
    warehouse: "WH-RUH-02",
    quantity: 92,
    minStock: 150,
    unit: "sheet",
    unitCost: 38,
  },
  {
    id: 10,
    sku: "TIL-POR-60",
    name: "Porcelain Tile 600x600",
    category: "Finishes",
    warehouse: "WH-DXB-02",
    quantity: 14800,
    minStock: 5000,
    unit: "m²",
    unitCost: 42,
  },
  {
    id: 11,
    sku: "INS-RW-50",
    name: "Rockwool Insulation 50mm",
    category: "Insulation",
    warehouse: "WH-DXB-01",
    quantity: 1100,
    minStock: 600,
    unit: "m²",
    unitCost: 18,
  },
  {
    id: 12,
    sku: "GFR-DUC-50",
    name: "GI Ducting 50cm",
    category: "MEP",
    warehouse: "WH-RUH-01",
    quantity: 0,
    minStock: 200,
    unit: "m",
    unitCost: 64,
  },
];

// Equipment
export interface Equipment {
  id: number;
  code: string;
  name: string;
  type: string;
  projectId: number;
  operator: string;
  fuel: number;
  status: "operational" | "maintenance" | "idle" | "breakdown";
  availability: number;
  nextMaintenance: string;
  hours: number;
  cost: number;
}

export const equipment: Equipment[] = [
  {
    id: 1,
    code: "EQ-CAT-320-04",
    name: "Caterpillar 320 Hydraulic Excavator",
    type: "Excavator",
    projectId: 1,
    operator: "Hamad Al-Sharif",
    fuel: 78,
    status: "operational",
    availability: 94,
    nextMaintenance: "2025-03-15",
    hours: 4820,
    cost: 2400,
  },
  {
    id: 2,
    code: "EQ-CAT-745-02",
    name: "Caterpillar 745 Articulated Truck",
    type: "Dump Truck",
    projectId: 1,
    operator: "Salem Al-Qahtani",
    fuel: 62,
    status: "operational",
    availability: 91,
    nextMaintenance: "2025-02-28",
    hours: 3640,
    cost: 1850,
  },
  {
    id: 3,
    code: "EQ-LIE-LTM1100",
    name: "Liebherr LTM 1100 Mobile Crane",
    type: "Crane",
    projectId: 2,
    operator: "Ravi Kumar",
    fuel: 45,
    status: "maintenance",
    availability: 72,
    nextMaintenance: "2025-01-30",
    hours: 6200,
    cost: 4800,
  },
  {
    id: 4,
    code: "EQ-KOM-PC360",
    name: "Komatsu PC360LC Excavator",
    type: "Excavator",
    projectId: 3,
    operator: "Yusuf Khan",
    fuel: 88,
    status: "operational",
    availability: 96,
    nextMaintenance: "2025-04-10",
    hours: 2100,
    cost: 2200,
  },
  {
    id: 5,
    code: "EQ-VOL-FH16",
    name: "Volvo FH16 750 Heavy Hauler",
    type: "Truck",
    projectId: 3,
    operator: "Diego Martinez",
    fuel: 71,
    status: "operational",
    availability: 89,
    nextMaintenance: "2025-03-02",
    hours: 5420,
    cost: 1950,
  },
  {
    id: 6,
    code: "EQ-BOM-BG-38",
    name: "BOMAG BW 213 Roller",
    type: "Compactor",
    projectId: 1,
    operator: "Mahmoud Ali",
    fuel: 34,
    status: "idle",
    availability: 0,
    nextMaintenance: "2025-02-14",
    hours: 2980,
    cost: 980,
  },
  {
    id: 7,
    code: "EQ-PUT-MEWP",
    name: "Putzmeister 63-5 Concrete Pump",
    type: "Concrete Pump",
    projectId: 2,
    operator: "Anders Hansen",
    fuel: 56,
    status: "operational",
    availability: 92,
    nextMaintenance: "2025-03-22",
    hours: 4180,
    cost: 3200,
  },
  {
    id: 8,
    code: "EQ-JCB-3CX",
    name: "JCB 3CX Backhoe Loader",
    type: "Loader",
    projectId: 4,
    operator: "Tomas Novák",
    fuel: 81,
    status: "operational",
    availability: 88,
    nextMaintenance: "2025-02-08",
    hours: 3920,
    cost: 1450,
  },
  {
    id: 9,
    code: "EQ-CAT-D8T",
    name: "Caterpillar D8T Bulldozer",
    type: "Bulldozer",
    projectId: 3,
    operator: "Kofi Asante",
    fuel: 64,
    status: "breakdown",
    availability: 0,
    nextMaintenance: "2025-01-28",
    hours: 6800,
    cost: 4100,
  },
  {
    id: 10,
    code: "EQ-ATL-COPCO",
    name: "Atlas Copco XAS 750 Compressor",
    type: "Compressor",
    projectId: 5,
    operator: "Anna Petrova",
    fuel: 47,
    status: "operational",
    availability: 95,
    nextMaintenance: "2025-04-05",
    hours: 1880,
    cost: 720,
  },
];

// Activities (dashboard)
export interface Activity {
  id: number;
  type: "po" | "boq" | "milestone" | "alert" | "delivery" | "approval";
  title: string;
  description: string;
  actor: string;
  timestamp: string;
}

export const activities: Activity[] = [
  {
    id: 1,
    type: "approval",
    title: "Purchase Order PO-2025-0043 approved",
    description: "Reinforcement steel batch approved for Riyadh Metro Phase 4",
    actor: "Khalid Al-Mansoori",
    timestamp: "12 min ago",
  },
  {
    id: 2,
    type: "delivery",
    title: "Delivery received at WH-RUH-01",
    description: "480 tons of 16mm rebar from Hadeed",
    actor: "Warehouse System",
    timestamp: "1 hour ago",
  },
  {
    id: 3,
    type: "alert",
    title: "Stock alert: GI Ducting 50cm",
    description: "Inventory at 0 — below minimum threshold of 200m",
    actor: "Inventory Monitor",
    timestamp: "2 hours ago",
  },
  {
    id: 4,
    type: "milestone",
    title: "Milestone reached: Foundation complete",
    description: "Marina Heights — all 64 pile caps completed on schedule",
    actor: "Sarah Chen",
    timestamp: "5 hours ago",
  },
  {
    id: 5,
    type: "boq",
    title: "BOQ revision v3 published",
    description: "Riyadh Metro — MEP category revised with new HVAC quantities",
    actor: "Layla Hassan",
    timestamp: "Yesterday",
  },
  {
    id: 6,
    type: "po",
    title: "New RFQ submitted",
    description: "Granite cladding RFQ sent to 4 suppliers",
    actor: "Procurement Team",
    timestamp: "Yesterday",
  },
];

export interface AIInsight {
  id: number;
  category: "risk" | "opportunity" | "forecast" | "optimization";
  title: string;
  description: string;
  impact: string;
  confidence: number;
  project?: string;
}

export const aiInsights: AIInsight[] = [
  {
    id: 1,
    category: "risk",
    title: "Schedule slippage risk on Solaris Data Center",
    description:
      "AI analysis of 18 months of progress data, weather patterns, and sub-contractor throughput suggests a 23% probability of 6-week delay in Q2 2025 due to critical path equipment delivery.",
    impact: "Potential cost overrun: $1.8M",
    confidence: 87,
    project: "PRJ-2024-011",
  },
  {
    id: 2,
    category: "opportunity",
    title: "Bulk procurement savings identified",
    description:
      "Consolidating rebar orders across 3 active projects could unlock 8.2% volume discount with Hadeed and reduce logistics by 14 tons of CO₂.",
    impact: "Estimated savings: $284,000",
    confidence: 92,
  },
  {
    id: 3,
    category: "optimization",
    title: "Equipment redeployment reduces idle time",
    description:
      "Moving BOMAG roller from Riyadh Phase 4 to NEOM Section B would reduce idle time from 41% to 12% over the next 6 weeks.",
    impact: "Save $96,000 in rental",
    confidence: 81,
  },
  {
    id: 4,
    category: "forecast",
    title: "Cash flow dip predicted in March",
    description:
      "Projected outgoing payments will exceed inflows by $4.2M in week 11 due to overlapping milestone billings. Consider negotiating 15-day payment terms with 2 key subcontractors.",
    impact: "Working capital: $4.2M",
    confidence: 78,
  },
];

// Reports / charts data
export const monthlySpend = [
  { month: "Aug", planned: 8.2, actual: 7.8 },
  { month: "Sep", planned: 9.4, actual: 10.1 },
  { month: "Oct", planned: 11.8, actual: 11.2 },
  { month: "Nov", planned: 13.2, actual: 14.6 },
  { month: "Dec", planned: 15.4, actual: 14.9 },
  { month: "Jan", planned: 17.8, actual: 18.4 },
  { month: "Feb", planned: 19.2, actual: 0 },
  { month: "Mar", planned: 21.5, actual: 0 },
];

export const costBreakdown = [
  { name: "Materials", value: 48, color: "#1E3A8A" },
  { name: "Labor", value: 27, color: "#F59E0B" },
  { name: "Equipment", value: 12, color: "#22C55E" },
  { name: "Subcontractors", value: 9, color: "#3B5BDB" },
  { name: "Overhead", value: 4, color: "#9CA3AF" },
];

export const cashflow = [
  { week: "W1", inflow: 12.4, outflow: 8.2 },
  { week: "W2", inflow: 9.8, outflow: 11.4 },
  { week: "W3", inflow: 14.2, outflow: 9.6 },
  { week: "W4", inflow: 11.8, outflow: 13.4 },
  { week: "W5", inflow: 16.4, outflow: 12.1 },
  { week: "W6", inflow: 13.6, outflow: 14.8 },
  { week: "W7", inflow: 18.2, outflow: 15.6 },
  { week: "W8", inflow: 15.4, outflow: 17.2 },
  { week: "W9", inflow: 19.8, outflow: 14.4 },
  { week: "W10", inflow: 17.2, outflow: 16.8 },
  { week: "W11", inflow: 12.6, outflow: 19.4 },
  { week: "W12", inflow: 16.8, outflow: 13.2 },
];

export const projectHealth = [
  { project: "Riyadh Metro", health: 86 },
  { project: "Marina Heights", health: 78 },
  { project: "NEOM Section B", health: 71 },
  { project: "Al Maryah Mall", health: 94 },
  { project: "Qatar Library", health: 82 },
  { project: "Solaris DC", health: 48 },
  { project: "Cairo Monorail", health: 64 },
];

export const workforceAllocation = [
  { project: "Riyadh Metro", workers: 1240 },
  { project: "NEOM Section B", workers: 2150 },
  { project: "Marina Heights", workers: 580 },
  { project: "Al Maryah Mall", workers: 320 },
  { project: "Qatar Library", workers: 180 },
  { project: "Solaris DC", workers: 240 },
  { project: "Cairo Monorail", workers: 60 },
];

export const supplierQuotations = [
  {
    id: 1,
    item: "C50/60 Ready-mix Concrete",
    qty: 28400,
    unit: "m³",
    quotes: [
      { supplier: "Saudi Readymix", price: 142, lead: 3, total: 4_032_800 },
      { supplier: "Unibeton", price: 148, lead: 4, total: 4_203_200 },
      { supplier: "Al Kifah Readymix", price: 156, lead: 2, total: 4_430_400 },
      { supplier: "RDC Arabia", price: 139, lead: 5, total: 3_947_600 },
    ],
  },
  {
    id: 2,
    item: "HV Power Cables 33kV",
    qty: 14200,
    unit: "m",
    quotes: [
      { supplier: "Nexans KSA", price: 38.5, lead: 24, total: 546_700 },
      { supplier: "Prysmian Group", price: 41.2, lead: 18, total: 585_040 },
      { supplier: "Polycab", price: 36.8, lead: 32, total: 522_560 },
    ],
  },
];

export const notifications = [
  {
    id: 1,
    title: "3 POs awaiting your approval",
    description: "Total value: $5.2M",
    type: "approval",
    time: "2 min ago",
    unread: true,
  },
  {
    id: 2,
    title: "Stock alert: GI Ducting 50cm",
    description: "Inventory below minimum at WH-RUH-01",
    type: "alert",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: 3,
    title: "New BOQ revision submitted",
    description: "Riyadh Metro — MEP category",
    type: "update",
    time: "3 hours ago",
    unread: true,
  },
  {
    id: 4,
    title: "Delivery confirmed",
    description: "PO-2025-0042 — 480 tons rebar",
    type: "success",
    time: "5 hours ago",
    unread: false,
  },
  {
    id: 5,
    title: "Meeting reminder",
    description: "Weekly project review at 14:00",
    type: "event",
    time: "Tomorrow",
    unread: false,
  },
];

export const meetings = [
  {
    id: 1,
    title: "Riyadh Metro — Weekly Progress Review",
    date: "2025-01-28",
    time: "14:00 — 15:30",
    attendees: ["Khalid Al-Mansoori", "Sarah Chen", "Layla Hassan", "James Whitaker"],
    agenda: [
      "Review Q4 milestone completion",
      "Approve revised BOQ for MEP category",
      "Discuss supplier delays from Nexans KSA",
      "Cash flow forecast for February",
    ],
    decisions: [
      "Approved fast-track delivery for HVAC chillers",
      "Postponed granite cladding decision by 1 week",
    ],
  },
];

// Utility
export const formatCurrency = (value: number, compact = false): string => {
  if (compact) {
    if (value >= 1_000_000_000)
      return `$${(value / 1_000_000_000).toFixed(2)}B`;
    if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
    if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
    return `$${value}`;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatNumber = (value: number): string =>
  new Intl.NumberFormat("en-US").format(value);
