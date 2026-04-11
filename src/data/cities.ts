/**
 * Top global cities by metro area population (2024 estimates, millions).
 * Sources: UN World Urbanization Prospects, demographia.com, public estimates.
 * Numbers are approximate — good enough for visualization, not for academic work.
 */

export type Continent =
  | "Asia"
  | "Africa"
  | "Europe"
  | "N. America"
  | "S. America"
  | "Oceania";

export interface City {
  name: string;
  country: string;
  continent: Continent;
  lat: number;
  lng: number;
  /** Metro area population in millions */
  pop: number;
}

export const SOURCE_ATTRIBUTION =
  "UN World Urbanization Prospects + Demographia 2024 estimates";

export const cities: City[] = [
  { name: "Tokyo",          country: "Japan",         continent: "Asia",       lat:  35.68, lng:  139.76, pop: 37.4 },
  { name: "Delhi",          country: "India",         continent: "Asia",       lat:  28.61, lng:   77.21, pop: 32.9 },
  { name: "Shanghai",       country: "China",         continent: "Asia",       lat:  31.23, lng:  121.47, pop: 28.5 },
  { name: "Dhaka",          country: "Bangladesh",    continent: "Asia",       lat:  23.81, lng:   90.41, pop: 23.2 },
  { name: "São Paulo",      country: "Brazil",        continent: "S. America", lat: -23.55, lng:  -46.63, pop: 22.6 },
  { name: "Cairo",          country: "Egypt",         continent: "Africa",     lat:  30.04, lng:   31.24, pop: 22.2 },
  { name: "Mexico City",    country: "Mexico",        continent: "N. America", lat:  19.43, lng:  -99.13, pop: 22.1 },
  { name: "Beijing",        country: "China",         continent: "Asia",       lat:  39.90, lng:  116.41, pop: 21.7 },
  { name: "Mumbai",         country: "India",         continent: "Asia",       lat:  19.08, lng:   72.88, pop: 21.0 },
  { name: "Osaka",          country: "Japan",         continent: "Asia",       lat:  34.69, lng:  135.50, pop: 19.0 },
  { name: "New York City",  country: "USA",           continent: "N. America", lat:  40.71, lng:  -74.01, pop: 18.8 },
  { name: "Karachi",        country: "Pakistan",      continent: "Asia",       lat:  24.86, lng:   67.01, pop: 17.6 },
  { name: "Chongqing",      country: "China",         continent: "Asia",       lat:  29.43, lng:  106.91, pop: 17.0 },
  { name: "Istanbul",       country: "Turkey",        continent: "Asia",       lat:  41.01, lng:   28.98, pop: 16.0 },
  { name: "Buenos Aires",   country: "Argentina",     continent: "S. America", lat: -34.60, lng:  -58.38, pop: 15.4 },
  { name: "Lagos",          country: "Nigeria",       continent: "Africa",     lat:   6.52, lng:    3.38, pop: 15.4 },
  { name: "Kolkata",        country: "India",         continent: "Asia",       lat:  22.57, lng:   88.36, pop: 15.1 },
  { name: "Manila",         country: "Philippines",   continent: "Asia",       lat:  14.60, lng:  120.98, pop: 14.6 },
  { name: "Kinshasa",       country: "DR Congo",      continent: "Africa",     lat:  -4.33, lng:   15.31, pop: 14.5 },
  { name: "Tianjin",        country: "China",         continent: "Asia",       lat:  39.34, lng:  117.36, pop: 13.6 },
  { name: "Guangzhou",      country: "China",         continent: "Asia",       lat:  23.13, lng:  113.27, pop: 13.6 },
  { name: "Rio de Janeiro", country: "Brazil",        continent: "S. America", lat: -22.91, lng:  -43.17, pop: 13.6 },
  { name: "Lahore",         country: "Pakistan",      continent: "Asia",       lat:  31.55, lng:   74.34, pop: 13.1 },
  { name: "Bangalore",      country: "India",         continent: "Asia",       lat:  12.97, lng:   77.59, pop: 13.2 },
  { name: "Shenzhen",       country: "China",         continent: "Asia",       lat:  22.54, lng:  114.06, pop: 12.6 },
  { name: "Moscow",         country: "Russia",        continent: "Europe",     lat:  55.76, lng:   37.62, pop: 12.6 },
  { name: "Los Angeles",    country: "USA",           continent: "N. America", lat:  34.05, lng: -118.24, pop: 12.5 },
  { name: "Chennai",        country: "India",         continent: "Asia",       lat:  13.08, lng:   80.27, pop: 11.5 },
  { name: "Bogotá",         country: "Colombia",      continent: "S. America", lat:   4.71, lng:  -74.07, pop: 11.3 },
  { name: "Paris",          country: "France",        continent: "Europe",     lat:  48.86, lng:    2.35, pop: 11.0 },
  { name: "Jakarta",        country: "Indonesia",     continent: "Asia",       lat:  -6.21, lng:  106.85, pop: 11.0 },
  { name: "Lima",           country: "Peru",          continent: "S. America", lat: -12.05, lng:  -77.04, pop: 11.0 },
  { name: "Bangkok",        country: "Thailand",      continent: "Asia",       lat:  13.76, lng:  100.50, pop: 10.7 },
  { name: "Seoul",          country: "South Korea",   continent: "Asia",       lat:  37.57, lng:  126.98, pop: 10.0 },
  { name: "Nagoya",         country: "Japan",         continent: "Asia",       lat:  35.18, lng:  136.91, pop:  9.6 },
  { name: "Hyderabad",      country: "India",         continent: "Asia",       lat:  17.39, lng:   78.49, pop:  9.7 },
  { name: "Tehran",         country: "Iran",          continent: "Asia",       lat:  35.69, lng:   51.39, pop:  9.4 },
  { name: "London",         country: "UK",            continent: "Europe",     lat:  51.51, lng:   -0.13, pop:  9.5 },
  { name: "Chicago",        country: "USA",           continent: "N. America", lat:  41.88, lng:  -87.63, pop:  8.9 },
  { name: "Hanoi",          country: "Vietnam",       continent: "Asia",       lat:  21.03, lng:  105.85, pop:  8.4 },
  { name: "Riyadh",         country: "Saudi Arabia",  continent: "Asia",       lat:  24.71, lng:   46.68, pop:  7.7 },
  { name: "Baghdad",        country: "Iraq",          continent: "Asia",       lat:  33.31, lng:   44.36, pop:  7.5 },
  { name: "Hong Kong",      country: "China",         continent: "Asia",       lat:  22.32, lng:  114.17, pop:  7.5 },
  { name: "Madrid",         country: "Spain",         continent: "Europe",     lat:  40.42, lng:   -3.70, pop:  6.7 },
  { name: "Toronto",        country: "Canada",        continent: "N. America", lat:  43.65, lng:  -79.38, pop:  6.4 },
  { name: "Singapore",      country: "Singapore",     continent: "Asia",       lat:   1.35, lng:  103.82, pop:  5.9 },
  { name: "Sydney",         country: "Australia",     continent: "Oceania",    lat: -33.87, lng:  151.21, pop:  5.4 },
  { name: "Berlin",         country: "Germany",       continent: "Europe",     lat:  52.52, lng:   13.40, pop:  4.5 },
  { name: "Rome",           country: "Italy",         continent: "Europe",     lat:  41.90, lng:   12.50, pop:  4.3 },
  { name: "Dubai",          country: "UAE",           continent: "Asia",       lat:  25.20, lng:   55.27, pop:  3.6 },
];

/**
 * Convert lat/lng to a 3D point on a sphere.
 * Earth is rendered with default Three.js axis convention; the +X side of
 * the texture lines up with longitude 0, so the math below produces the
 * correct visual orientation.
 */
export function latLngToVec3(
  lat: number,
  lng: number,
  radius: number,
): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return [x, y, z];
}

/**
 * Map a population value (millions) to a heat color.
 * <  5M  → blue
 * < 10M  → cyan
 * < 15M  → green
 * < 20M  → yellow
 * < 30M  → orange
 * ≥ 30M  → red
 */
export function popColor(pop: number): string {
  if (pop < 5)  return "#3b82f6";
  if (pop < 10) return "#06b6d4";
  if (pop < 15) return "#10b981";
  if (pop < 20) return "#facc15";
  if (pop < 30) return "#f97316";
  return "#ef4444";
}
