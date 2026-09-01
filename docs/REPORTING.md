# Reporting

**Status: vocabulary and architecture defined now; `packages/reporting` is populated in Phase 4,**
after Phase 2 (Operations) produces the service-visit/clock-event/supply-usage data there is to
report on.

## Principle

Not a fixed set of canned reports — a multidimensional reporting engine. Every required report
(below) must be expressible as a filter/group-by/metric combination, not a bespoke query.

## Filters

Contractor, Contractor Code, Client, Community, Location, Service Type, Date, Date Range, Day,
Week, Month, Quarter, Year, Route, Service Status, Task, Supply, Incident, Billing Status, GPS
Status, Compensation Status.

## Group by

Contractor, Client, Community, Location, Service Type, Route, Day, Week, Month.

## Metrics

Number of Service Visits, Number of Contractor Participations, Completed/Incomplete/Skipped
Services, Locations Serviced, Communities Serviced, Visit Hours, Actual Contractor Labor Hours,
Compensation Hours, Average Duration, Supply Usage, Service Charges, Supply Charges, Additional
Charges, Client Billing, Contractor Compensation, Incidents, GPS Exceptions.

Note the three time metrics are never collapsed (see BUSINESS_RULES §3/§4 and
docs/COMPENSATION.md) — a report can show Visit Hours, Actual Contractor Labor Hours and
Compensation Hours side by side for the same rows, and they will legitimately differ.

## Report Builder (web)

Date range → Filter by → Group by → Metrics → Preview / Print / PDF / Excel / CSV / Saved Report
Configuration.

## Required canned reports (Phase 4)

Contractor Report, Community Report, Location Report, Service Type Report, Daily Route Report,
Service Proof Report, Monthly Client Report, Supply Usage Report, Incident Report, GPS Exception
Report, Billing Report, Compensation Report. Each of these should be a saved Report Builder
configuration, not a separately-coded query path, so the builder and the canned reports never
drift apart.

## Access control on reports

Financial metrics (Service Charges, Client Billing, Contractor Compensation) are gated by the
`viewFinancials` capability (`@wow/types` `ROLE_CAPABILITIES`) — a contractor-role user must not
be able to request a report that includes them, at the query layer, not just hidden in the UI.

## Restricted data in exports

Credential fields (door/gate/alarm codes) must never appear in any report or export — see
docs/SECURITY.md "Sensitive access credentials". The report builder's column allow-list is the
enforcement point.
