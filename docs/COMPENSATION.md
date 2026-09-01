# Compensation & Billing

**Status: types and rule hierarchy defined now (`@wow/types`); calculation logic in
`@wow/business-logic` is populated in Phase 5 (Financial), after Phase 2 produces real clock and
visit data to compute from.**

## The three numbers that must never be confused (BUSINESS_RULES §3/§4/§5)

| Concept | What it is | Who controls it |
|---|---|---|
| Visit Duration | Elapsed time the property was actively being serviced | Derived from the visit's own start/end, not any one contractor's clock |
| Actual Contractor Labor | Sum of every participating contractor's actual worked minutes | Derived from `clock_events` per contractor (Phase 2) |
| Compensation Hours | Owner-defined paid/allocated time | Computed by a `CompensationMethod`, from — but never overwriting — actual clock data |

Example from the source instructions: a property active 8–10 PM is 2 visit-hours; three
contractors working it may produce ~6 actual contractor labor-hours; compensation could be
computed any number of ways from those 6 hours depending on the rule in force. All three numbers
are stored and reportable independently (docs/REPORTING.md).

**Hard rule: compensation calculation must never alter clock records.** `@wow/business-logic`
functions are pure — `(visit, clock events, compensation rule) -> allocation` — with no writes.

## Compensation methods (`@wow/types` `CompensationMethod`)

`individual_actual_hours`, `equal_split`, `split_visit_duration`, `weighted_split`, `fixed_hours`,
`fixed_dollar_amount`, `per_service`, `per_location`, `percentage`, `manual_allocation`.

## Compensation rule hierarchy

```
Service Visit Override → Location Rule → Community Rule → Client Rule → Organization Default
```

(`@wow/types` `CompensationRuleScope`.) Every `compensation_allocations` row (Phase 5) must record
*which* level of this hierarchy actually produced the applied rule — not just the resulting
number — so a later audit can answer "why was this contractor paid this amount" without guessing.

## Billing (client-facing, deliberately decoupled)

BUSINESS_RULES §5: if a client pays $100 for a service and three contractors perform it, the
invoice remains $100 unless the pricing rule explicitly ties billing to contractor count/hours.
Billing methods (`@wow/types` `BillingMethod`): `flat_rate_per_service`, `hourly_rate`,
`monthly_fixed_rate`, `per_task_rate`, `custom`.

## Money representation

All money is integer cents end-to-end (`@wow/utils` `dollarsToCents`/`formatCents`) — never a
floating-point dollar amount — to keep billing and compensation math exact.

## Historical integrity

Once a billing period is locked or a compensation allocation is finalized (Phase 5 "Approval /
locking"), corrections are new, linked rows referencing what they correct — never in-place
edits — consistent with BUSINESS_RULES §10 and the same append-only pattern as `audit_logs`.
