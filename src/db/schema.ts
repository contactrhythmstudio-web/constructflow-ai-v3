import {
  pgTable,
  serial,
  text,
  integer,
  numeric,
  timestamp,
  boolean,
  date,
  pgEnum,
} from "drizzle-orm/pg-core";

export const projectStatus = pgEnum("project_status", [
  "planning",
  "in_progress",
  "on_hold",
  "completed",
  "delayed",
]);

export const poStatus = pgEnum("po_status", [
  "draft",
  "pending_approval",
  "approved",
  "shipped",
  "delivered",
  "cancelled",
]);

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  code: text("code").notNull(),
  client: text("client").notNull(),
  location: text("location").notNull(),
  manager: text("manager").notNull(),
  contractValue: numeric("contract_value").notNull(),
  spent: numeric("spent").notNull(),
  completion: integer("completion").notNull(),
  status: projectStatus("status").notNull(),
  startDate: date("start_date").notNull(),
  endDate: date("end_date").notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const boqItems = pgTable("boq_items", {
  id: serial("id").primaryKey(),
  projectId: integer("project_id").notNull(),
  category: text("category").notNull(),
  item: text("item").notNull(),
  unit: text("unit").notNull(),
  quantity: numeric("quantity").notNull(),
  unitPrice: numeric("unit_price").notNull(),
  supplier: text("supplier"),
  total: numeric("total").notNull(),
  approved: boolean("approved").notNull().default(false),
  revision: integer("revision").notNull().default(1),
});

export const suppliers = pgTable("suppliers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  rating: numeric("rating").notNull(),
  leadTime: integer("lead_time").notNull(),
  onTime: numeric("on_time").notNull(),
  contact: text("contact").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  location: text("location").notNull(),
  totalOrders: integer("total_orders").notNull(),
  totalValue: numeric("total_value").notNull(),
});

export const purchaseOrders = pgTable("purchase_orders", {
  id: serial("id").primaryKey(),
  code: text("code").notNull(),
  projectId: integer("project_id").notNull(),
  supplierId: integer("supplier_id").notNull(),
  status: poStatus("status").notNull(),
  total: numeric("total").notNull(),
  createdAt: date("created_at").notNull(),
  expectedDelivery: date("expected_delivery").notNull(),
  items: integer("items").notNull(),
});

export const inventory = pgTable("inventory", {
  id: serial("id").primaryKey(),
  sku: text("sku").notNull(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  warehouse: text("warehouse").notNull(),
  quantity: integer("quantity").notNull(),
  minStock: integer("min_stock").notNull(),
  unit: text("unit").notNull(),
  unitCost: numeric("unit_cost").notNull(),
});

export const equipment = pgTable("equipment", {
  id: serial("id").primaryKey(),
  code: text("code").notNull(),
  name: text("name").notNull(),
  type: text("type").notNull(),
  projectId: integer("project_id").notNull(),
  operator: text("operator").notNull(),
  fuel: numeric("fuel").notNull(),
  status: text("status").notNull(),
  availability: integer("availability").notNull(),
  nextMaintenance: date("next_maintenance").notNull(),
});
