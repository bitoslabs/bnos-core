// ============================================
// 📡 NOSTR EVENT KINDS - CENTRAL REGISTRY
// Single source of truth for all Nostr event kinds used in the POS
// Using parameterized replaceable events (kind 30000-39999)
// ============================================

/**
 * Nostr Event Kinds organized by domain
 *
 * Ranges:
 * - 30078-30099: Store Configuration
 * - 30100-30199: Catalog (Products, Categories, Units)
 * - 30200-30299: Transactions (Orders, Payments, Refunds)
 * - 30300-30399: Customers & Loyalty
 * - 30400-30499: Inventory Management
 * - 30500-30599: Staff & Access Control
 * - 30600-30699: Branch Management
 * - 30700-30799: Supply Chain (Suppliers, POs)
 * - 30800-30899: Accounting
 * - 30950-30999: Marketplace Integration
 * - 31100-31199: Project Manager (Issues, Sprints, Boards)
 */
export const NOSTR_KINDS = {
  // ─────────────────────────────────────────
  // 🌐 STANDARD NOSTR KINDS (0-999)
  // ─────────────────────────────────────────
  /** User profile metadata (NIP-01) */
  PROFILE: 0,
  /** Text note / Short-form content (NIP-01) */
  TEXT_NOTE: 1,
  /** Contact list / Follow list (NIP-02) */
  CONTACT_LIST: 3,
  /** Encrypted direct message (NIP-04) */
  ENCRYPTED_DM: 4,
  /** Event deletion (NIP-09) */
  DELETION: 5,
  /** Reaction to an event (NIP-25) */
  REACTION: 7,

  // ─────────────────────────────────────────
  // 📡 EPHEMERAL EVENTS (1000-9999)
  // ─────────────────────────────────────────
  /** Typing indicator (ephemeral) */
  TYPING_INDICATOR: 1040,

  // ─────────────────────────────────────────
  // 🔔 REAL-TIME ALERTS (30050-30059)
  // Parameterized replaceable for better relay propagation
  // ─────────────────────────────────────────
  /** POS real-time alert (new order, bill request, waiter call) - cross-device */
  POS_ALERT: 1050,

  // ─────────────────────────────────────────
  // 💳 PAYMENT & ZAP (9700-9799)
  // ─────────────────────────────────────────
  /** Zap receipt (NIP-57) */
  ZAP_RECEIPT: 9735,

  // ─────────────────────────────────────────
  // 🔐 AUTHENTICATION (22000-22999)
  // ─────────────────────────────────────────
  /** Staff authentication challenge/response */
  STAFF_AUTH: 22242,
  /** HTTP authentication (NIP-98) */
  HTTP_AUTH: 27235,

  // ─────────────────────────────────────────
  // 📋 STORE CONFIGURATION (30078-30099)
  // ─────────────────────────────────────────
  /** Store settings, config, preferences (private/encrypted) */
  STORE_SETTINGS: 30078,
  /** Public store profile for marketplace discovery */
  STORE_PROFILE: 30079,
  /** Table/room layout and status */
  TABLE: 30080,

  // ─────────────────────────────────────────
  // 🛍️ CATALOG DATA (30100-30199)
  // ─────────────────────────────────────────
  /** Individual product listing */
  PRODUCT: 30100,
  /** Product category/group */
  CATEGORY: 30101,
  /** Unit of measurement (pc, kg, etc.) */
  UNIT: 30102,
  /** Product modifier groups (size, toppings) */
  MODIFIER_GROUP: 30103,
  /** Ingredient for recipes */
  INGREDIENT: 30104,
  /** Recipe (ingredients + instructions) */
  RECIPE: 30105,
  /** Recipe category */
  RECIPE_CATEGORY: 30106,
  /** Combo/bundle definition */
  COMBO_DEFINITION: 30107,

  // ─────────────────────────────────────────
  // 🧾 TRANSACTIONS (30200-30299)
  // ─────────────────────────────────────────
  /** Order record */
  ORDER: 30200,
  /** Payment proof/receipt */
  PAYMENT: 30201,
  /** Refund record */
  REFUND: 30202,
  /** Invoice for customers */
  INVOICE: 30203,
  /** Invoice payment record */
  INVOICE_PAYMENT: 30204,
  /** Contract/rental agreement */
  CONTRACT: 30205,
  /** Rental asset (room, equipment, vehicle) */
  RENTAL_ASSET: 30206,
  /** Rental booking/reservation */
  RENTAL_BOOKING: 30207,
  /** Contract/asset/booking change history log */
  CONTRACT_HISTORY: 30208,
  /** Contract payment record */
  CONTRACT_PAYMENT: 30209,
  /** Table session (active dining visit) */
  TABLE_SESSION: 30210,
  /** Kitchen ticket (prep ticket from order items) */
  KITCHEN_TICKET: 30211,
  /** Kitchen status event (item/ticket status history) */
  KITCHEN_STATUS_EVENT: 30212,
  /** Printer job (print queue and result) */
  PRINTER_JOB: 30213,

  // ─────────────────────────────────────────
  // 👥 CUSTOMERS & LOYALTY (30300-30399)
  // ─────────────────────────────────────────
  /** Customer profile */
  CUSTOMER: 30300,
  /** Loyalty points transaction */
  LOYALTY_POINTS: 30301,
  /** Reward claim/redemption */
  LOYALTY_REWARD: 30302,
  /** Coupon/discount code */
  COUPON: 30310,
  /** Membership tier/plan */
  MEMBERSHIP: 30311,
  /** Membership subscription */
  MEMBERSHIP_SUBSCRIPTION: 30312,
  /** Promotion (BOGO, discounts, bundles) */
  PROMOTION: 30313,
  /** Promotion usage log */
  PROMOTION_USAGE: 30314,
  /** Membership check-in (gym attendance) */
  MEMBERSHIP_CHECK_IN: 30315,

  // ─────────────────────────────────────────
  // 📦 INVENTORY MANAGEMENT (30400-30499)
  // ─────────────────────────────────────────
  /** Stock adjustment record */
  STOCK_ADJUSTMENT: 30400,
  /** Inventory count session */
  INVENTORY_COUNT: 30401,
  /** Cycle count record */
  CYCLE_COUNT: 30402,

  // ─────────────────────────────────────────
  // 👤 STAFF & ACCESS CONTROL (30500-30599)
  // ─────────────────────────────────────────
  /** Staff member profile */
  STAFF_MEMBER: 30500,
  /** POS session log */
  POS_SESSION: 30501,
  /** Audit trail entry */
  AUDIT_LOG: 30502,
  /** Company code → owner pubkey mapping */
  COMPANY_INDEX: 30503,
  /** Permission grant event */
  PERMISSION_GRANT: 30510,
  /** Permission revoke event */
  PERMISSION_REVOKE: 30511,
  /** Wrapped company data encryption key grant */
  COMPANY_KEY_GRANT: 30512,
  /** Shift record (opening/closing cash, sales summary) */
  SHIFT: 30520,
  /** Cash drawer event (cash in/out, paid out, bank deposit) */
  CASH_EVENT: 30521,
  /** Staff sync data (cross-device synchronization) */
  STAFF_SYNC: 30590,
  /** User workspace list (encrypted, synced across devices with same nsec) */
  USER_WORKSPACES: 30591,

  // ─────────────────────────────────────────
  // 🏢 BRANCH MANAGEMENT (30600-30699)
  // ─────────────────────────────────────────
  /** Branch/location details */
  BRANCH: 30600,
  /** Restaurant table setup by branch */
  RESTAURANT_TABLE: 30610,
  /** Printer route (category/item to printer mapping) */
  PRINTER_ROUTE: 30611,

  // ─────────────────────────────────────────
  // 🚚 SUPPLY CHAIN (30700-30799)
  // ─────────────────────────────────────────
  /** Supplier profile */
  SUPPLIER: 30700,
  /** Branch-specific stock levels */
  BRANCH_STOCK: 30701,
  /** Purchase order */
  PURCHASE_ORDER: 30702,
  /** Inter-branch stock transfer */
  STOCK_TRANSFER: 30703,

  // ─────────────────────────────────────────
  // 💰 ACCOUNTING (30800-30899)
  // ─────────────────────────────────────────
  /** Chart of accounts entry */
  ACCOUNT: 30800,
  /** Journal entry (double-entry) */
  JOURNAL_ENTRY: 30801,
  /** Expense record */
  EXPENSE: 30802,
  /** Financial report snapshot */
  FINANCIAL_REPORT: 30803,

  // ─────────────────────────────────────────
  // 📚 HELP & DOCUMENTATION (30850-30899)
  // ─────────────────────────────────────────
  /** Dynamic help article (wiki-style) */
  HELP_ARTICLE: 30850,

  // ─────────────────────────────────────────
  // 📧 REPLACEABLE RECEIPTS (31000-31999)
  // ─────────────────────────────────────────
  /** Replaceable receipt event */
  RECEIPT: 31111,

  // ─────────────────────────────────────────
  // 💬 TEAM CHAT & MESSAGING (30900-30949)
  // ─────────────────────────────────────────
  /** Team chat channel metadata (replaceable) - Legacy NIP-28 */
  CHAT_CHANNEL: 30900,
  /** Chat message (regular event) - Legacy NIP-28 */
  CHAT_MESSAGE: 1234,

  // ─────────────────────────────────────────
  // 💳 SYSTEM SUBSCRIPTION (30960-30969)
  // Platform subscription, billing, entitlements
  // ─────────────────────────────────────────
  /** System plan catalog */
  SYSTEM_PLAN: 30960,
  /** System subscription */
  SYSTEM_SUBSCRIPTION: 30961,
  /** System invoice */
  SYSTEM_INVOICE: 30962,
  /** System payment */
  SYSTEM_PAYMENT: 30963,
  /** System usage snapshot */
  SYSTEM_USAGE_SNAPSHOT: 30964,
  /** System payment provider */
  SYSTEM_PAYMENT_PROVIDER: 30965,

  // ─────────────────────────────────────────
  // 🏪 MARKETPLACE INTEGRATION (30950-30959)
  // Decentralized store discovery & inter-store commerce
  // ─────────────────────────────────────────
  /** Store listing for marketplace discovery (search, filters) */
  MARKETPLACE_LISTING: 30950,
  /** Product listing for cross-store discovery & catalog sync */
  MARKETPLACE_PRODUCT: 30951,
  /** Cross-store order routing (multi-vendor orders) */
  MARKETPLACE_ORDER: 30952,
  /** Store-to-store connection/partnership (follow, partner, supplier) */
  STORE_CONNECTION: 30953,
  /** Public store profile for discovery (enhanced profile with hours, services) */
  PUBLIC_STORE_PROFILE: 30954,
  /** Customer review/rating for a store */
  MARKETPLACE_REVIEW: 30955,

  // ─────────────────────────────────────────
  // 📣 CHANNEL CHAT - NIP-28 (Legacy)
  // ─────────────────────────────────────────
  /** Channel creation event (NIP-28) */
  CHANNEL_CREATE: 40,
  /** Channel message (NIP-28) */
  CHANNEL_MESSAGE: 42,

  // ─────────────────────────────────────────
  // 👥 GROUP CHAT - NIP-29 (Modern)
  // ─────────────────────────────────────────
  /** Group metadata (name, avatar, settings) - NIP-29 */
  GROUP_METADATA: 39000,
  /** Group admins list - NIP-29 */
  GROUP_ADMINS: 39001,
  /** Group members list - NIP-29 */
  GROUP_MEMBERS: 39002,
  /** Group chat message - NIP-29 */
  GROUP_CHAT_MESSAGE: 9,
  /** Delete message from group - NIP-29 */
  GROUP_DELETE_MESSAGE: 5,

  // ─────────────────────────────────────────
  // 🗂️ PROJECT MANAGER (31100-31199)
  // Jira-like project tracking
  // ─────────────────────────────────────────
  /** Project board (like a Jira Project) */
  PM_PROJECT: 31100,
  /** Sprint / iteration */
  PM_SPRINT: 31101,
  /** Issue / ticket (bug, story, task, epic) */
  PM_ISSUE: 31102,
  /** Comment on an issue */
  PM_COMMENT: 31105,
  /** Label / tag definition */
  PM_LABEL: 31104,
  /** Milestone / version */
  PM_MILESTONE: 31105,
  /** Workflow status config (columns: To Do → Done) */
  PM_WORKFLOW: 31106,
  /** Kanban board view config */
  PM_BOARD: 31107,
  /** Project Wiki / Rich Markdown Page */
  PM_PAGE: 31109,
} as const;

/**
 * Type for all valid Nostr event kinds
 */
export type NostrKind = (typeof NOSTR_KINDS)[keyof typeof NOSTR_KINDS];

export type NostrKindLifecycle =
  | "regular"
  | "replaceable"
  | "ephemeral"
  | "addressable";

/**
 * Conflicts between deployed BNOS meanings and the public Nostr Registry of
 * Kinds. They remain readable legacy values but must not be presented as the
 * registered meaning.
 */
export const NOSTR_KIND_REGISTRY_CONFLICTS = [
  { name: "TYPING_INDICATOR", kind: 1040, registeredAs: "OpenTimestamps" },
  { name: "STAFF_AUTH", kind: 22242, registeredAs: "Client Authentication" },
  { name: "MEMBERSHIP", kind: 30311, registeredAs: "Live Event" },
  {
    name: "MEMBERSHIP_SUBSCRIPTION",
    kind: 30312,
    registeredAs: "Interactive Room",
  },
  { name: "PROMOTION", kind: 30313, registeredAs: "Conference Event" },
  {
    name: "MEMBERSHIP_CHECK_IN",
    kind: 30315,
    registeredAs: "User Statuses",
  },
  { name: "CYCLE_COUNT", kind: 30402, registeredAs: "Classified Listing" },
] as const;

/**
 * Get kind name from kind number (for debugging)
 */
export function getKindName(kind: number): string | undefined {
  return Object.entries(NOSTR_KINDS).find(([, v]) => v === kind)?.[0];
}

export function getKindNames(kind: number): string[] {
  return Object.entries(NOSTR_KINDS)
    .filter(([, value]) => value === kind)
    .map(([name]) => name);
}

export function getKindLifecycle(kind: number): NostrKindLifecycle {
  if (kind === 0 || kind === 3 || (kind >= 10_000 && kind < 20_000)) {
    return "replaceable";
  }
  if (kind >= 20_000 && kind < 30_000) return "ephemeral";
  if (kind >= 30_000 && kind < 40_000) return "addressable";
  return "regular";
}

export function isAddressableKind(kind: number): boolean {
  return getKindLifecycle(kind) === "addressable";
}

/**
 * Check whether only the latest value for an event coordinate is retained.
 * This includes normal replaceable and addressable events.
 */
export function isReplaceableKind(kind: number): boolean {
  const lifecycle = getKindLifecycle(kind);
  return lifecycle === "replaceable" || lifecycle === "addressable";
}
