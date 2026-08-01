export type GloTag = [name: string, ...values: string[]];

export type GloNostrEvent = {
  id: string;
  pubkey: string;
  created_at: number;
  kind: number;
  tags: GloTag[];
  content: string;
  sig: string;
};

export type GloUnsignedEvent = Omit<GloNostrEvent, "id" | "sig">;

export type GloEventTemplate = Omit<GloUnsignedEvent, "pubkey"> & {
  pubkey?: string;
};

export type GloEventLifecycle =
  | "regular"
  | "replaceable"
  | "ephemeral"
  | "addressable";

export type GloVisibility = "public" | "organization" | "private";

export type GloEncryption = {
  encrypted: true;
  scheme: string;
  keyId?: string;
};

export type GloExtensionValue =
  | null
  | boolean
  | number
  | string
  | GloExtensionValue[]
  | { [key: string]: GloExtensionValue };

export type GloExtensions = Record<string, GloExtensionValue>;
