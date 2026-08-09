/**
 * Hash generator helper for digital forensic file hashing simulation.
 */

export function generateSimpleMD5(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  const hex = Math.abs(hash).toString(16).padStart(8, "0");
  return `${hex}a83b2c1f900147e62d4e8910${hex}`;
}

export function generateSimpleSHA256(str: string): string {
  let hash1 = 5381;
  let hash2 = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash1 = (hash1 * 33) ^ char;
    hash2 = (hash2 << 5) - hash2 + char;
  }
  const part1 = Math.abs(hash1).toString(16).padStart(8, "0");
  const part2 = Math.abs(hash2).toString(16).padStart(8, "0");
  return `f93e${part1}c8b20194a73e${part2}998a10427bc5618f3a9e2d73f11`;
}
