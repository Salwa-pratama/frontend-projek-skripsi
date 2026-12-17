/**
 * Utility untuk parsing datetime dari backend.
 * Backend mengirim UTC tanpa sufiks zona (contoh: "2026-12-08T06:46:51").
 * Browser mem-parsing ini sebagai waktu lokal (WIB/GMT+7), menyebabkan offset ~6h45m.
 * Fungsi ini menambahkan "Z" jika string tidak punya sufiks Z atau offset (+HH:MM/-HH:MM).
 */
export function parseServerDate(
  dateString: string | null | undefined,
): Date | null {
  if (!dateString) return null;

  // Sudah punya Z atau offset seperti +07:00 / -05:00
  if (dateString.endsWith("Z") || /[+-]\d{2}:\d{2}$/.test(dateString)) {
    return new Date(dateString);
  }

  // Tambahkan Z untuk memaksa parsing sebagai UTC
  return new Date(dateString + "Z");
}

/**
 * Helper untuk mendapatkan timestamp (ms) dari server date string.
 * Mengembalikan 0 jika string tidak valid/kosong.
 */
export function getServerTimestamp(
  dateString: string | null | undefined,
): number {
  const date = parseServerDate(dateString);
  return date ? date.getTime() : 0;
}

/**
 * Helper untuk cek apakah server date masih di masa depan (active).
 * Mengembalikan false jika string kosong/invalid.
 */
export function isServerDateActive(
  dateString: string | null | undefined,
): boolean {
  const timestamp = getServerTimestamp(dateString);
  return timestamp > Date.now();
}

/**
 * Helper untuk hitung sisa waktu dalam ms dari server date hingga sekarang.
 * Mengembalikan 0 jika sudah lewat atau string invalid.
 */
export function getServerTimeRemaining(
  dateString: string | null | undefined,
): number {
  const timestamp = getServerTimestamp(dateString);
  if (timestamp <= 0) return 0;
  return Math.max(0, timestamp - Date.now());
}
