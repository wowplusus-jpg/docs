# Access Information

**Sensitive.** Door codes, gate codes, alarm codes, lockbox combinations, fob instructions,
passwords. Target fields (`BUSINESS_DATA_DICTIONARY.md` §SECURE LOCATION CREDENTIAL):

`location_code, credential_type, credential_label, credential_value, instructions,
visibility_rule`

This data must never appear in client-facing reports, invoices, generic exports, or public PDFs
(`docs/SECURITY.md`). Once imported (Phase 1), it lives in `location_credentials`, a table
separate from `locations`, with its own permission-controlled access and an access log (who
viewed which credential, when).
