export interface Coordinates {
  latitude: number;
  longitude: number;
}

export function getDistanceBetweenPoints(a: Coordinates, b: Coordinates): number {
  const R = 6371000; // Earth's radius in meters

  const toRadians = (deg: number) => (deg * Math.PI) / 180;

  const lat1 = toRadians(a.latitude);
  const lat2 = toRadians(b.latitude);
  const deltaLat = toRadians(b.latitude - a.latitude);
  const deltaLon = toRadians(b.longitude - a.longitude);

  const haversine =
    Math.sin(deltaLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));

  return R * c; // distance in meters
}
