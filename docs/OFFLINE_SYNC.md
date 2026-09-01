# Offline Synchronization

**Status: contract defined now (`@wow/types` `sync.ts`); implementation lands in Phase 2**
alongside clock events, tasks, supplies, notes, photos and incidents on mobile.

## Requirement

Field operation must continue with weak or no connectivity. Offline-capable actions: viewing the
assigned route and authorized property instructions, clock-in/out, task completion, recording
supplies, notes, photos, incidents. On reconnect: synchronize automatically, preserve device
timestamps, record server sync timestamps, prevent duplicates, and show sync state in the UI.

## Mechanism

Every offline-capable mutation is wrapped in an `OfflineMutationEnvelope<TPayload>`:

```ts
interface OfflineMutationEnvelope<TPayload> {
  clientMutationId: string;   // client-generated UUID, stable across retries
  deviceTimestamp: string;    // ISO 8601, captured at the moment of the action
  payload: TPayload;
}
```

- **`clientMutationId`** is generated once, on-device, at the moment the action happens (not at
  sync time), and is stable across retries of the same logical write — the server uses it as an
  idempotency key so a flaky connection replaying the same mutation never produces duplicate
  rows.
- **`deviceTimestamp`** is preserved as the authoritative "when this actually happened" value even
  though the row may not reach the server until much later; a separate server-assigned
  `synced_at`/`created_at` records when the write actually landed. Both are kept — see
  BUSINESS_RULES §10, "preserve device timestamps."
- **`sync_status`** (`@wow/types` `SyncStatus`: `pending_sync` / `synced` / `sync_conflict`) is
  carried on every offline-writable row so the mobile UI can render an honest sync indicator
  instead of assuming success.

## Local storage (Phase 2 implementation plan)

The mobile app persists the day's published route, location instructions (non-credential fields;
see docs/SECURITY.md for why credentials get separate, narrower caching rules), and any
not-yet-synced mutations to on-device storage, and replays queued mutations in order on
reconnect. Conflict handling (`sync_conflict`) surfaces to a manager for review rather than
silently picking a winner, consistent with BUSINESS_RULES §10's "never silently overwrite."

## What's explicitly out of scope for Phase 0/1

No offline queue, local database, or background sync worker exists yet — `apps/mobile` currently
only needs network connectivity for authentication. Building the offline queue ahead of Phase 2's
actual offline-capable features (clock events, tasks, etc.) would be scaffolding with nothing to
exercise it.
