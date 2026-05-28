export type MigrationStorage = {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem?: (key: string) => void;
};

export const BNOS_MIGRATION_FLAGS = {
  BNOS_SPACE_V1_STARTED: "bnos_migration_bnos_space_v1_started",
  BNOS_SPACE_V1_SETTINGS_DONE: "bnos_migration_bnos_space_v1_settings_done",
  BNOS_SPACE_V1_BRANCHES_DONE: "bnos_migration_bnos_space_v1_branches_done",
  BNOS_SPACE_V1_CATALOG_DONE: "bnos_migration_bnos_space_v1_catalog_done",
  BNOS_SPACE_V1_CUSTOMERS_DONE: "bnos_migration_bnos_space_v1_customers_done",
  BNOS_SPACE_V1_ORDERS_DONE: "bnos_migration_bnos_space_v1_orders_done",
  BNOS_SPACE_V1_PROMOTIONS_DONE: "bnos_migration_bnos_space_v1_promotions_done",
  BNOS_SPACE_V1_INVENTORY_DONE: "bnos_migration_bnos_space_v1_inventory_done",
  BNOS_SPACE_V1_STAFF_DONE: "bnos_migration_bnos_space_v1_staff_done",
  BNOS_SPACE_V1_COMPLETE: "bnos_migration_bnos_space_v1_complete",
} as const;

export type BnosMigrationFlag =
  (typeof BNOS_MIGRATION_FLAGS)[keyof typeof BNOS_MIGRATION_FLAGS];

export const readMigrationFlag = (
  storage: MigrationStorage | undefined,
  flag: BnosMigrationFlag,
) => storage?.getItem(flag) === "true";

export const writeMigrationFlag = (
  storage: MigrationStorage | undefined,
  flag: BnosMigrationFlag,
  value = true,
) => {
  if (!storage) return;
  storage.setItem(flag, value ? "true" : "false");
};
