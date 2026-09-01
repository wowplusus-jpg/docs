import type { GeoPoint } from '@wow/types';

/**
 * Mapping-provider abstraction (MASTER_PROJECT_INSTRUCTIONS "Mapping":
 * "Provider abstraction. Initial provider may use Mapbox. Keep architecture
 * open to Google Maps, Apple Maps, Waze, Spoke or future providers.").
 *
 * This interface is the Phase 0 architecture decision; a Mapbox-backed
 * implementation is added in Phase 2 (Operations) alongside Routes and
 * Today's Route. Do not implement provider-specific code against this
 * package directly from apps/web or apps/mobile — always go through a
 * MapProvider implementation so the provider can be swapped later.
 */
export interface MapProvider {
  geocodeAddress(address: string): Promise<GeoPoint | null>;
  reverseGeocode(point: GeoPoint): Promise<string | null>;
  optimizeStopOrder(origin: GeoPoint, stops: GeoPoint[]): Promise<number[]>; // returns stop indices in visit order
  estimateDriveTimeMinutes(from: GeoPoint, to: GeoPoint): Promise<number>;
}
