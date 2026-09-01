# Product Specification — WOW Janitorial Tracking

## What this is

A production-grade commercial janitorial operations platform: the operational, reporting and
billing source of truth for a commercial janitorial subcontracting business. Not a spreadsheet
replacement or a CRUD toy — the system of record for who worked, where, when, on what, for how
long, and what it costs and pays out.

## Core questions the system must always be able to answer

- WHO performed the work?
- WHERE was the work performed?
- WHEN was it performed?
- WHAT service was performed, and what tasks were required / completed?
- HOW LONG was the property service visit, and how long did each contractor actually work?
- WHAT supplies were used?
- WHAT route was followed?
- WHAT should the client be billed, and what should each contractor be paid?

These are related but must stay structurally separate — see BUSINESS_RULES and
docs/COMPENSATION.md.

## Three-part product

1. **WOW Mobile** (React Native / Expo) — field app for contractors and cleaners. Primary flow:
   Today's Route → Navigate → Arrive → Clock In → Perform Tasks → Record Supplies →
   Photos/Notes/Incidents → Clock Out → Next Stop.
2. **WOW Web** (Next.js) — management portal for owners, managers, supervisors and office staff:
   dashboard, scheduling, calendar, route planning, contractors, clients, communities, locations,
   service types, task templates, supplies, service history, reports, billing, compensation,
   imports/exports, administration, audit logs.
3. **WOW Cloud Backend** (Supabase/Postgres) — single source of truth for both. No duplicate
   business databases.

## Business hierarchy

```
Organization → Client / Hiring Company → Community → Location / Service Site
             → Scheduled Service → Service Visit
```

A Community may contain one or many Locations; the two are never combined into one concept.

## Non-negotiable business rules

See `BUSINESS_RULES.md` (source document) for the full text. Summary:

1. One visit can have many contractors — a job worked by three people is ONE Service Visit with
   THREE contractor participations, never three duplicate visits.
2. Different contractors may service the same location on different days; historical assignments
   never change when future assignments change.
3. Visit duration and contractor labor-hours are different metrics.
4. Compensation hours are a third, owner-defined metric — never derived by altering clock data.
5. Client billing is decoupled from contractor headcount unless a pricing rule explicitly ties
   them together.
6. Reporting must be multidimensional (contractor, community, location, client, service type,
   date, route, status, task, supply, incident, billing, compensation).
7. Access credentials (door/gate/alarm/lockbox) are restricted — never in client-facing exports.
8. Web and mobile share one backend.
9. Mobile must operate offline and sync without duplicating or losing data.
10. Historical integrity is mandatory — no silent overwrites of clock data, service records,
    assignments, billing, compensation or audit-relevant changes.

## Implementation phases

See `IMPLEMENTATION_PHASES.md` (source document) and `TASKS.md` for current status. Phase 6
(advanced/AI/commercial SaaS hardening) is explicitly deferred until the contract-critical path —
scheduling through reports and billing — is operational.

## Roles

Owner/Super Admin, Manager/Supervisor, Contractor/Cleaner, and a future Client Portal User.
A contractor *business record* and a *user account* are separate entities — a contractor may have
no login, and a manager may have a login without being a contractor.

## Non-goals (for now)

- Public self-service signup (accounts are provisioned by invite — see docs/SECURITY.md).
- Multi-organization membership per user (one profile → one organization; revisit only if a real
  multi-org customer requires it — see docs/ASSUMPTIONS.md).
- Anything listed under Phase 6 before the contract-critical workflow is done.
