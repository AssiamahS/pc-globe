/**
 * Shared types for pc-globe.
 *
 * Kept thin until v0.2 when we add data layers (country borders, population
 * markers, etc.). For now the only consumer is Globe.tsx itself.
 */

export interface GeoPoint {
  lat: number;
  lon: number;
}

export interface CityMarker extends GeoPoint {
  name: string;
  population?: number;
  type?: "capital" | "city" | "metro";
}
