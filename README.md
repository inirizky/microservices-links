# Microservice Links

Layanan untuk pengelolaan shortlink (tautan pendek) yang dibangun dengan Express.js, Prisma, dan MongoDB.

## Prasyarat

* Node.js versi 18 atau lebih baru.
* Database MongoDB.

## Cara Instalasi

1. Clone repositori ini.
2. Instal semua dependensi menggunakan npm:
```bash
npm install

```


3. Buat file `.env` di root direktori dan sesuaikan variabel berikut:
```env
DATABASE_URL="isi_koneksi_mongodb_anda"
JWT_SECRET="isi_dengan_secret_key_yang_sama_dengan_auth_service"
BASE_URL="http://localhost:3000"

```


4. Jalankan perintah untuk sinkronisasi skema database:
```bash
npx prisma generate

```



## Cara Menjalankan

Untuk menjalankan server dalam mode pengembangan:

```bash
npm run start

```

Server akan berjalan di `http://localhost:3002`.

## Struktur API

Semua endpoint di bawah ini memerlukan header `Authorization: Bearer <token_jwt>`:

* **POST** `/api/links/new`: Membuat tautan pendek baru.
* **GET** `/api/links/`: Mendapatkan semua daftar tautan milik pengguna.
* **GET** `/api/links/:slug`: Mendapatkan detail tautan berdasarkan slug.
* **PUT** `/api/links/:id`: Memperbarui URL atau slug pada tautan tertentu.
* **DELETE** `/api/links/:id`: Menghapus tautan.

## Teknologi yang Digunakan

* **Express.js**: Framework web utama.
* **Prisma**: ORM untuk interaksi database MongoDB.
* **JWT**: Digunakan untuk verifikasi akses pengguna.
