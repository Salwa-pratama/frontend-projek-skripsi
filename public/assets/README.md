# Aset Landing Page

Semua aset UI disimpan di sini agar mudah diganti tanpa mengubah komponen.

## Struktur

```
public/assets/
├── avatars/   # Foto profil testimoni (saat ini placeholder)
├── brand/     # Logo, maskot, dan ikon brand
└── images/    # Ilustrasi / screenshot tambahan
```

## Cara mengganti

1. Simpan file baru dengan nama yang sama (mis. `avatars/pembelajar-1.jpg`).
2. Untuk foto profil, gunakan rasio 1:1 minimal 256×256 px.
3. Path di kode memakai `/assets/...` dan dirender lewat `next/image`.
4. Jika menambah aset baru, daftarkan path-nya di `lib/landing-content.ts`
   atau komponen terkait.

## Catatan

- Avatar saat ini adalah placeholder hasil unduhan dari mockup desain.
- Foto dan testimoni akan diganti dengan konten asli setelah kelas pilot.
- Folder `brand/` dan `images/` disiapkan untuk aset gambar berikutnya.
