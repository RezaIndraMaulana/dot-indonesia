# NestJS MVC Admin Panel

[![NestJS Version](https://img.shields.io/badge/NestJS-v10.x-E0234E?logo=nestjs)](https://nestjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-v5.x-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![TypeORM](https://img.shields.io/badge/TypeORM-v0.3.x-orange)](https://typeorm.io/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com/)

Aplikasi Web Admin Panel internal berbasis arsitektur **MVC (Model-View-Controller)** yang dibangun menggunakan framework **NestJS**, **TypeORM**, dan database **MySQL**. Bagian antarmuka (View) dikembangkan menggunakan template engine **EJS** dan framework CSS **Bootstrap 5** untuk menghasilkan performa yang cepat dan tampilan yang responsif bagi pengguna admin.

---

## 🚀 Fitur Utama

- **Authentication Gateway:** Sistem login sederhana untuk mengamankan hak akses halaman dashboard utama.
- **Manajemen Data Relasional:** Fitur CRUD relasional One-to-Many antara tabel Kategori (*Categories*) dan Artikel (*Articles*).
- **Pencarian Global Dinamis:** Filter pencarian data secara *real-time* langsung via query database di modul kategori maupun artikel.
- **Robust Error Handling:** Sistem validasi *case-insensitive* untuk mendeteksi nama kategori atau judul artikel duplikat sebelum masuk ke database, lengkap dengan notifikasi alert Bootstrap yang informatif.
- **Hybrid API Support (Content-Negotiation):** Controller cerdas yang mampu melayani dua format sekaligus; merender HTML jika diakses melalui Web Browser, dan mengembalikan data JSON bersih jika ditembak melalui Postman (`Accept: application/json`).

---

## 📐 Desain & Skema Database

Aplikasi ini menggunakan database bernama `nestjs_mvc_db` dengan relasi **One-to-Many**. Satu kategori dapat memiliki banyak artikel, sementara satu artikel hanya terikat pada satu kategori khusus.

### 1. Tabel `categories`
| Nama Kolom | Tipe Data | Atribut | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `INT` | Primary Key, Auto Increment | ID unik kategori |
| `name` | `VARCHAR(255)` | Not Null, Unique (Case-Insensitive) | Nama kategori |
| `description` | `TEXT` | Nullable | Deskripsi singkat kategori |

### 2. Tabel `articles`
| Nama Kolom | Tipe Data | Atribut | Keterangan |
| :--- | :--- | :--- | :--- |
| `id` | `INT` | Primary Key, Auto Increment | ID unik artikel |
| `title` | `VARCHAR(255)` | Not Null, Unique (Case-Insensitive) | Judul artikel |
| `content` | `LONGTEXT` | Not Null | Isi/konten lengkap artikel |
| `categoryId` | `INT` | Foreign Key | Relasi ke `categories.id` (`ON DELETE CASCADE`) |

---

## 📸 Screenshot Aplikasi

Berikut adalah dokumentasi visual antarmuka dari 4 halaman utama aplikasi NestJS MVC Admin Panel:

| 1. Halaman Login (`LoginPage`) | 2. Halaman Utama (`Dashboard`) |
|---|---|
| <img src="LoginPage.png" width="100%" alt="Login Page"/> | <img src="Dashboard.png" width="100%" alt="Dashboard Page"/> |

| 3. Halaman Kategori (`CategoriesPage`) | 4. Halaman Artikel (`ArticlePage`) |
|---|---|
| <img src="CategoriesPage.png" width="100%" alt="Categories Page"/> | <img src="ArticlePage.png" width="100%" alt="Article Page"/> |

---

## 📦 Core Dependencies

Daftar pustaka (*dependencies*) utama yang digunakan dalam pengembangan project ini (dapat dilihat pada berkas `package.json`):

```json
"dependencies": {
  "@nestjs/common": "^10.0.0",
  "@nestjs/core": "^10.0.0",
  "@nestjs/platform-express": "^10.0.0",
  "@nestjs/typeorm": "^10.0.2",
  "typeorm": "^0.3.20",
  "mysql2": "^3.9.0",
  "ejs": "^3.1.9",
  "express-ejs-layouts": "^2.5.1",
  "reflect-metadata": "^0.2.0",
  "rxjs": "^7.8.1"
}
