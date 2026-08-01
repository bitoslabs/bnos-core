import { NOSTR_KINDS } from "../events/kinds.js";
import type { NostrEvent } from "../types/nostr.js";
import type { SyncQueryWindow } from "./cursor.js";
import { withQueryWindow } from "./cursor.js";
import { getTagValue, uniqueLatest } from "./events.js";

export type BootstrapSyncMode = "workspace" | "full";
export type BootstrapQuery = Record<string, unknown>;
export type BootstrapQueryEvents = (
  filter: BootstrapQuery,
) => Promise<NostrEvent[]>;
export type BootstrapImportEvent = (event: NostrEvent) => Promise<boolean>;
export type BootstrapProfileSync = (
  window: SyncQueryWindow,
) => Promise<{ imported: number; cursor: number }>;

export type BootstrapQueryPlanOptions = {
  mode?: BootstrapSyncMode;
  pubkey: string;
  window: SyncQueryWindow;
  queryEvents: BootstrapQueryEvents;
  importEvent: BootstrapImportEvent;
  syncProfile?: BootstrapProfileSync;
  getEventCompanyId: (event: NostrEvent) => string;
};

export type BootstrapQueryPlanResult = {
  imported: number;
  staffFound: number;
  companyIds: string[];
  companyAuthorPubkeys: string[];
  staffEvents: NostrEvent[];
  ownCompanyEvents: NostrEvent[];
  cursor: number;
};

export async function bootstrapIdentityAndCompanies(
  options: BootstrapQueryPlanOptions,
): Promise<BootstrapQueryPlanResult> {
  const mode = options.mode || "full";
  const profileResult = options.syncProfile
    ? await options.syncProfile(options.window)
    : { imported: 0, cursor: options.window.until };

  const staffEvents = uniqueLatest(
    await options.queryEvents(
      withQueryWindow(
        {
          kinds: [NOSTR_KINDS.STAFF_MEMBER],
          "#p": [options.pubkey],
          limit: 100,
        },
        options.window,
      ),
    ),
  );

  let imported = profileResult.imported;
  for (const event of staffEvents) {
    if (await options.importEvent(event)) imported++;
  }

  const ownCompanyEvents = uniqueLatest(
    await options.queryEvents(
      withQueryWindow(
        {
          kinds: [NOSTR_KINDS.STORE_SETTINGS],
          authors: [options.pubkey],
          limit: mode === "workspace" ? 50 : 100,
        },
        options.window,
      ),
    ),
  );

  const companyIds = [
    ...new Set(
      [
        ...staffEvents.map(
          (event) => options.getEventCompanyId(event) || getTagValue(event, "d"),
        ),
        ...ownCompanyEvents.map(
          (event) => options.getEventCompanyId(event) || getTagValue(event, "d"),
        ),
      ].filter(Boolean),
    ),
  ] as string[];

  const companyAuthorPubkeys = [
    ...new Set(
      [
        options.pubkey,
        ...staffEvents.map((event) => event.pubkey),
        ...ownCompanyEvents.map((event) => event.pubkey),
      ].filter(Boolean),
    ),
  ];

  return {
    imported,
    staffFound: staffEvents.length,
    companyIds,
    companyAuthorPubkeys,
    staffEvents,
    ownCompanyEvents,
    cursor: Math.max(
      options.window.until,
      profileResult.cursor,
      ...staffEvents.map((event) => event.created_at || 0),
      ...ownCompanyEvents.map((event) => event.created_at || 0),
    ),
  };
}
