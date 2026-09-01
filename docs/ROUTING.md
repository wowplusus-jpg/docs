# Routing

**Status: architecture decision only — no implementation until Phase 2.** This document records
the decision now so Phase 2 doesn't relitigate it.

## Provider abstraction

MASTER_PROJECT_INSTRUCTIONS: "Provider abstraction. Initial provider may use Mapbox. Keep
architecture open to Google Maps, Apple Maps, Waze, Spoke or future providers."

`packages/routing/src/provider.ts` defines `MapProvider`:

```ts
interface MapProvider {
  geocodeAddress(address: string): Promise<GeoPoint | null>;
  reverseGeocode(point: GeoPoint): Promise<string | null>;
  optimizeStopOrder(origin: GeoPoint, stops: GeoPoint[]): Promise<number[]>;
  estimateDriveTimeMinutes(from: GeoPoint, to: GeoPoint): Promise<number>;
}
```

Neither app may call a mapping SDK directly outside a `MapProvider` implementation. The first
implementation (Phase 2) wraps Mapbox; a provider swap later is an additive implementation, not a
rewrite of every call site.

## Routes (Phase 2 data model, per MASTER_PROJECT_INSTRUCTIONS "ROUTES")

`routes` / `route_stops` will carry: route code (`WOW-RT-20260901-03`), date, contractor(s),
starting point, ordered stops, estimated vs. actual arrival, estimated vs. actual duration, drive
time, mileage, status. Web portal requirements: manual reordering, drag-and-drop, optimization,
add/remove stops, reassignment, publish to mobile.

## Geolocation classification

`GeofenceStatus` (`@wow/types`) — `inside_geofence` / `near_location` / `outside_geofence` /
`gps_unavailable`. Per MASTER_PROJECT_INSTRUCTIONS: GPS exceptions require *review*, never an
automatic accusation — the UI must present these as a classification for a manager to look at, not
a verdict rendered against a contractor.

## Offline behavior

Assigned route data, stop order, and location instructions must be available offline (see
docs/OFFLINE_SYNC.md) — the mobile app caches the day's published route locally rather than
fetching it stop-by-stop during the shift.
