export function toRunnableCode(code: string): string {
  const lines = code.split("\n");
  const prompted = lines
    .map((line) => {
      const match = line.match(/^(?:>>>|\.\.\.) ?(.*)$/);
      return match ? match[1] : null;
    })
    .filter((line): line is string => line !== null);

  // Contoh dokumentasi interaktif menyisipkan prompt >>> / ... dan output.
  // Untuk sandbox, ambil hanya baris input agar program bisa dijalankan ulang.
  if (prompted.length > 0) {
    return prompted.join("\n").trimEnd();
  }

  return code;
}
