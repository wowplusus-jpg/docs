/**
 * MASTER_PROJECT_INSTRUCTIONS "GEOLOCATION". Exceptions require review,
 * never automatic accusation — this stays a classification, not a verdict.
 */
export const GEOFENCE_STATUSES = [
  'inside_geofence',
  'near_location',
  'outside_geofence',
  'gps_unavailable',
] as const;

export type GeofenceStatus = (typeof GEOFENCE_STATUSES)[number];

export interface GeoPoint {
  latitude: number;
  longitude: number;
  accuracyMeters: number | null;
}
