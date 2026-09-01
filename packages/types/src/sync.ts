/**
 * MASTER_PROJECT_INSTRUCTIONS "OFFLINE MODE". Every field-writable record
 * carries a sync_status so the mobile UI can show sync state and the
 * backend can de-duplicate replayed writes. See docs/OFFLINE_SYNC.md.
 */
export const SYNC_STATUSES = ['pending_sync', 'synced', 'sync_conflict'] as const;

export type SyncStatus = (typeof SYNC_STATUSES)[number];

/**
 * Attached to every offline-capable mutation so the server can
 * deduplicate replayed writes after a reconnect.
 */
export interface OfflineMutationEnvelope<TPayload> {
  /** Client-generated UUID, stable across retries of the same logical write. */
  clientMutationId: string;
  deviceTimestamp: string; // ISO 8601, set on-device at the moment of action
  payload: TPayload;
}
