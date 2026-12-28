/** A file size the way the KRDS file upload shows it, such as 17KB or 20MB. */
export function formatFileSize(bytes: number): string {
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes, unit = 0;
  while (value >= 1024 && unit < units.length - 1) { value /= 1024; unit += 1; }
  const rounded = Math.round(value * 10) / 10;
  return rounded === 1024 && unit < units.length - 1 ? `1${units[unit + 1]}` : `${rounded}${units[unit]}`;
}
