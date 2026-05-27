export type NostrTag = string[];

export interface NostrEvent {
  id: string;
  pubkey: string;
  created_at: number;
  kind: number;
  tags: NostrTag[];
  content: string;
  sig: string;
}

export interface UnsignedNostrEvent {
  pubkey?: string;
  created_at: number;
  kind: number;
  tags: NostrTag[];
  content: string;
}
