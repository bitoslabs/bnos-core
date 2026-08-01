import {
  GLO_KINDS,
  GLO_OBJECT_KINDS,
  getGloKindForType,
} from "./kinds.js";
import {
  GLO_SPEC,
  GLO_VERSION,
  isGloObject,
  type GloObject,
  type GloObjectType,
} from "./model.js";
import type {
  GloEventTemplate,
  GloNostrEvent,
  GloTag,
  GloUnsignedEvent,
} from "./types.js";

const SAFE_SEGMENT = /^[A-Za-z0-9._~-]+$/;

export const GLO_LABEL_NAMESPACE = GLO_SPEC;

const assertSegment = (name: string, value: string) => {
  if (!value || !SAFE_SEGMENT.test(value)) {
    throw new Error(
      `Invalid GLO ${name}: use only letters, numbers, dot, underscore, tilde, or hyphen`,
    );
  }
};

export const createGloIdentifier = (type: string, id: string) => {
  assertSegment("type", type);
  assertSegment("id", id);
  return `${GLO_SPEC}:v${GLO_VERSION}:${type}:${id}`;
};

export const createGloAddress = (
  pubkey: string,
  type: string,
  id: string,
) => `${getGloKindForType(type)}:${pubkey}:${createGloIdentifier(type, id)}`;

export const getTagValue = (
  tags: readonly (readonly string[])[],
  name: string,
) => tags.find((tag) => tag[0] === name)?.[1];

export const getTagValues = (
  tags: readonly (readonly string[])[],
  name: string,
) =>
  tags
    .filter((tag) => tag[0] === name && typeof tag[1] === "string")
    .map((tag) => tag[1] as string);

export const createGloTags = (
  object: Pick<GloObject<unknown>, "id" | "type" | "scope" | "visibility" | "encryption">,
  options: {
    client?: string;
    summary?: string;
    extraTags?: GloTag[];
  } = {},
): GloTag[] => {
  const tags: GloTag[] = [
    ["d", createGloIdentifier(object.type, object.id)],
    ["L", GLO_LABEL_NAMESPACE],
    ["l", object.type, GLO_LABEL_NAMESPACE],
    ["t", `glo:type:${object.type}`],
    ["glo-version", String(GLO_VERSION)],
    ["visibility", object.visibility],
  ];

  if (object.scope.organizationId) {
    tags.push(
      ["organization", object.scope.organizationId],
      ["t", `glo:organization:${object.scope.organizationId}`],
    );
  }
  if (object.scope.locationId) {
    tags.push(
      ["location", object.scope.locationId],
      ["t", `glo:location:${object.scope.locationId}`],
    );
  }
  if (object.scope.organizationId && object.scope.locationId) {
    tags.push([
      "t",
      `glo:scope:${object.scope.organizationId}:${object.scope.locationId}`,
    ]);
  }
  if (object.scope.ownerPubkey) tags.push(["p", object.scope.ownerPubkey]);
  if (object.encryption) {
    tags.push(["encrypted"], ["encryption", object.encryption.scheme]);
    if (object.encryption.keyId) {
      tags.push(["encryption-key", object.encryption.keyId]);
    }
  }
  if (options.client) tags.push(["client", options.client]);
  if (options.summary) tags.push(["alt", options.summary]);
  if (options.extraTags) tags.push(...options.extraTags);
  return tags;
};

export const encodeGloContent = (object: GloObject<unknown>) =>
  JSON.stringify(object);

export const decodeGloContent = (content: string): GloObject<unknown> => {
  let value: unknown;
  try {
    value = JSON.parse(content);
  } catch {
    throw new Error("GLO event content is not valid JSON");
  }
  if (!isGloObject(value)) {
    throw new Error("GLO event content does not match the GLO v1 envelope");
  }
  return value;
};

export const createGloEventTemplate = (
  object: GloObject<unknown>,
  options: {
    createdAt?: number;
    client?: string;
    summary?: string;
    extraTags?: GloTag[];
  } = {},
): GloEventTemplate => {
  if (object.encryption) {
    throw new Error(
      "createGloEventTemplate serializes plaintext GLO JSON; encrypt the payload with a dedicated ciphertext adapter before publishing",
    );
  }

  return {
    kind: getGloKindForType(object.type),
    created_at: options.createdAt ?? Math.floor(Date.now() / 1000),
    tags: createGloTags(object, options),
    content: encodeGloContent(object),
  };
};

export type ParsedGloEvent = {
  event: GloNostrEvent | GloUnsignedEvent;
  object: GloObject<unknown>;
  address: string;
};

export const parseGloEvent = (
  event: GloNostrEvent | GloUnsignedEvent,
): ParsedGloEvent => {
  const object = decodeGloContent(event.content);
  const expectedKind = getGloKindForType(object.type);
  if (event.kind !== expectedKind) {
    throw new Error(
      `GLO ${object.type} requires kind ${expectedKind}, received ${event.kind}`,
    );
  }
  const expectedDTag = createGloIdentifier(object.type, object.id);
  if (getTagValue(event.tags, "d") !== expectedDTag) {
    throw new Error("GLO object identity does not match its d tag");
  }
  if (
    getTagValue(event.tags, "L") !== GLO_LABEL_NAMESPACE ||
    !event.tags.some(
      (tag) =>
        tag[0] === "l" &&
        tag[1] === object.type &&
        tag[2] === GLO_LABEL_NAMESPACE,
    )
  ) {
    throw new Error("GLO event is missing its namespaced type labels");
  }
  if (getTagValue(event.tags, "glo-version") !== String(GLO_VERSION)) {
    throw new Error("GLO event version tag does not match its envelope");
  }
  if (getTagValue(event.tags, "visibility") !== object.visibility) {
    throw new Error("GLO event visibility tag does not match its envelope");
  }
  if (
    getTagValue(event.tags, "organization") !== object.scope.organizationId ||
    getTagValue(event.tags, "location") !== object.scope.locationId
  ) {
    throw new Error("GLO event scope tags do not match its envelope");
  }
  const topics = new Set(getTagValues(event.tags, "t"));
  if (!topics.has(`glo:type:${object.type}`)) {
    throw new Error("GLO event is missing its indexed type topic");
  }
  if (
    object.scope.organizationId &&
    !topics.has(`glo:organization:${object.scope.organizationId}`)
  ) {
    throw new Error("GLO event is missing its indexed organization topic");
  }
  if (
    object.scope.locationId &&
    !topics.has(`glo:location:${object.scope.locationId}`)
  ) {
    throw new Error("GLO event is missing its indexed location topic");
  }
  if (
    object.scope.organizationId &&
    object.scope.locationId &&
    !topics.has(
      `glo:scope:${object.scope.organizationId}:${object.scope.locationId}`,
    )
  ) {
    throw new Error("GLO event is missing its indexed composite scope topic");
  }
  return {
    event,
    object,
    address: `${event.kind}:${event.pubkey}:${expectedDTag}`,
  };
};

export const createGloFilter = (input: {
  authors?: string[];
  types?: GloObjectType[];
  organizationId?: string;
  locationId?: string;
  since?: number;
  until?: number;
  limit?: number;
}) => {
  const scopeTopics: string[] = [];
  if (input.organizationId && input.locationId) {
    scopeTopics.push(
      `glo:scope:${input.organizationId}:${input.locationId}`,
    );
  } else if (input.organizationId) {
    scopeTopics.push(`glo:organization:${input.organizationId}`);
  } else if (input.locationId) {
    scopeTopics.push(`glo:location:${input.locationId}`);
  }

  return {
    kinds: input.types?.length
      ? [...new Set(input.types.map(getGloKindForType))]
      : [...GLO_OBJECT_KINDS],
    ...(input.authors?.length ? { authors: input.authors } : {}),
    ...(input.types?.length ? { "#l": input.types } : {}),
    ...(scopeTopics.length ? { "#t": scopeTopics } : {}),
    ...(input.since !== undefined ? { since: input.since } : {}),
    ...(input.until !== undefined ? { until: input.until } : {}),
    ...(input.limit !== undefined ? { limit: input.limit } : {}),
  };
};

export const createGloDeletionTemplate = (input: {
  pubkey: string;
  type: string;
  id: string;
  reason?: string;
  createdAt?: number;
}): GloEventTemplate => ({
  kind: GLO_KINDS.DELETE,
  created_at: input.createdAt ?? Math.floor(Date.now() / 1000),
  tags: [
    ["a", createGloAddress(input.pubkey, input.type, input.id)],
    ["k", String(getGloKindForType(input.type))],
  ],
  content: input.reason ?? "",
});
