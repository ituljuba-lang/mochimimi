# MochiMimi — Customer Website (Tahap 1)

Starter customer website responsif untuk jasa order multi-brand dan multi-outlet.

## Fitur pada tahap ini
- Landing page premium modern.
- Pencarian dan filter brand.
- Delapan brand awal: MIXUE, STARBUCKS, CHATTIME, KOPI KENANGAN, TOMORO, JANJI JIWA, CHAGEE, FORE.
- Pemilihan brand dan outlet.
- Kerangka katalog menu yang menunggu data outlet asli.
- Navigasi mobile responsif.

## Menjalankan project
Butuh Node.js 18.17+.

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Memasukkan data outlet asli
Edit `app/data.ts`, lalu isi array `outlets` dengan data yang sudah dikonfirmasi. Jangan memasukkan outlet contoh atau alamat perkiraan.

Contoh struktur:
```ts
{
  id: "outlet-id",
  brandId: "mixue",
  name: "Nama outlet sesuai data",
  address: "Alamat lengkap",
  city: "Kota",
  isOpen: true
}
```

## Catatan teknis
- Data brand dan outlet saat ini masih lokal (frontend demo), belum tersambung ke database.
- Harga, menu, stok, QRIS, WhatsApp, dan pembayaran belum aktif.
- Tahap berikutnya: Supabase + autentikasi + database multi-outlet + katalog produk per outlet.
- Gunakan hanya aset/logo resmi yang kamu punya izin untuk pakai. Saat ini identitas brand ditampilkan sebagai teks, bukan logo resmi.
