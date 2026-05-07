
export function buildMapsUrl(lat: number, lng: number, dirflg: string): string {
  const dest = `${lat},${lng}`;
  return `https://www.google.com/maps?saddr=My+Location&daddr=${dest}&dirflg=${dirflg}`;
}