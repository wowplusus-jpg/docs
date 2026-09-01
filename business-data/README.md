# Business Data

Landing zone for real WOW Janitorial business data as it's collected for import (Excel, CSV,
photos, screenshots, manual lists — per MASTER_PROJECT_INSTRUCTIONS "DATA IMPORT"). Nothing here
is imported into the database automatically; each subfolder maps to a table in
`BUSINESS_DATA_DICTIONARY.md` and becomes real records once Phase 1 (Master Data) import tooling
exists (`@wow/api` import functions, tracked in `TASKS.md`).

## Rules for anything placed here

- **Never commit real secrets or credentials as plain files.** Door/gate/alarm codes and similar
  belong in `access-information/` as source material for review, but the *database* representation
  (`location_credentials`, Phase 1) is permission-controlled and access-logged — see
  `docs/SECURITY.md`. Treat this folder as still-sensitive even before import.
- **Don't guess at missing fields.** If a spreadsheet is missing an address, phone number, or
  code, leave it blank and flag it rather than inventing a placeholder value — per
  MASTER_PROJECT_INSTRUCTIONS "DATA IMPORT": "preserve uncertain data for review, never silently
  discard information."
- One subfolder per entity type, matching `BUSINESS_DATA_DICTIONARY.md`:

| Folder | Dictionary section | Target table (phase) |
|---|---|---|
| `contractors/` | CONTRACTOR | `contractors` (Phase 1) |
| `clients/` | CLIENT | `clients` (Phase 1) |
| `communities/` | COMMUNITY | `communities` (Phase 1) |
| `locations/` | LOCATION | `locations` (Phase 1) |
| `access-information/` | SECURE LOCATION CREDENTIAL | `location_credentials` (Phase 1) |
| `service-types/` | SERVICE TYPE | `service_types` (Phase 1) |
| `task-lists/` | TASK | `task_templates` (Phase 1) |
| `supplies/` | SUPPLY | `supplies` (Phase 1) |
| `schedules/` | SCHEDULE | `schedules` / `schedule_rules` (Phase 2) |
| `pricing/` | PRICING | `pricing_rules` (Phase 1) |
| `reference-images/` | — | Supporting photos/screenshots for any of the above, not a table itself |

`COMPENSATION RULE` (from the dictionary) has no dedicated folder here — compensation rules are
configured by an owner/admin in-app (Phase 5), not imported from a spreadsheet.
