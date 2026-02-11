


# 🚀 Sekilas Task  
## Web App Manajemen Tugas Agensi – Built with Laravel & Inertia.js  

> **Simple. Structured. Scalable.**

Sekilas Task adalah web application internal untuk mengelola tugas dalam agensi **Sekilas Digital Agency**.  
Sistem ini dirancang untuk membantu admin dan tim bekerja lebih terstruktur dengan workflow drag & drop yang intuitif serta integrasi langsung ke Google Drive untuk manajemen file.

---

# 🧩 Tech Stack

## 🔙 Backend
- Laravel 12
- RESTful Architecture
- Google Drive API Integration
- Queue & Job Processing
- Authentication & Role Management

## 🎨 Frontend
- Inertia.js (SPA experience tanpa full API)
- React / Vue (sesuai implementasi)
- Tailwind CSS
- Drag & Drop Board System

## ☁️ Integrasi
- Google Drive API
- Folder otomatis per:
  - Client
  - Project
  - Task
  - User

---

# 🎯 Fitur Utama

## 📌 1. Manajemen Tugas Agensi
- Admin membuat tugas
- Assign ke karyawan
- Deadline tracking
- Status tracking

### Status Default:
- 🟢 To Do  
- 🟡 In Progress  
- 🔵 Review  
- ✅ Completed  

---

## 🧲 2. Drag & Drop Workflow

Task dapat dipindahkan hanya dengan:
- Drag  
- Drop  
- Status otomatis berubah  

Tanpa reload halaman karena menggunakan Inertia.js (SPA behavior).

---

## ☁️ 3. Google Drive Integration

Setiap tugas otomatis:
- Membuat folder di Google Drive
- Upload file langsung ke folder terkait
- Preview file langsung dari Drive
- Tanpa perlu download manual

### Struktur Folder Otomatis:
'''
````
Sekilas/
└── Client/
└── Project/
└── Task/
└── File Upload

````




## 👥 4. Role Management

Role yang tersedia:
- Admin
- Project Manager
- Staff / Karyawan

Hak akses dibatasi sesuai role.


## 📊 5. Monitoring & Transparansi

Admin dapat melihat:
- Siapa yang upload
- Jam upload
- Status perubahan
- Log aktivitas

Semua aktivitas tercatat untuk meningkatkan akuntabilitas tim.

---

# 🏗️ Arsitektur Sistem


Frontend (Inertia.js SPA)
↓
Laravel Controller
↓
Service Layer
↓
Google Drive API
↓
Database (MySQL)





### Pendekatan Arsitektur:
- Clean Controller
- Service Pattern
- Reusable Components
- Modular & Scalable Structure

---

# 🔄 Workflow Sistem

## 1️⃣ Admin Membuat Tugas
- Input nama tugas
- Assign user
- Tentukan deadline
- Sistem membuat folder otomatis di Google Drive

## 2️⃣ User Mengerjakan
- Upload file langsung ke task
- File tersimpan otomatis ke Drive
- Status dapat diubah via drag & drop

## 3️⃣ Admin Review
- Cek preview file
- Ubah status ke Review / Completed
- Berikan revisi jika diperlukan

---

# ⚡ Kenapa Menggunakan Inertia.js?

- Tidak perlu memisahkan frontend & backend
- Tidak perlu membuat API terpisah
- SPA experience tanpa kompleksitas full REST API
- Performa lebih cepat
- Struktur kode lebih bersih & maintainable

---

# 🚀 Instalasi

```bash
git clone https://github.com/username/sekilas-task.git
cd sekilas-task

composer install
npm install

cp .env.example .env
php artisan key:generate
````

Konfigurasi database di file `.env`

Kemudian jalankan:

```bash
php artisan migrate
npm run dev
php artisan serve
```

---

# 🔐 Konfigurasi Google Drive API

1. Buat project di Google Cloud Console
2. Enable Google Drive API
3. Buat Service Account
4. Download credentials JSON
5. Simpan di:

```
storage/app/google-drive.json
```

Tambahkan di `.env`:

```
GOOGLE_DRIVE_CREDENTIALS=storage/app/google-drive.json
GOOGLE_DRIVE_FOLDER_ID=ROOT_FOLDER_ID
```

---

# 📈 Future Development

* Notifikasi realtime (WebSocket / Pusher)
* Activity timeline
* Dashboard analytics
* Auto reminder deadline
* Client portal access
* Export laporan PDF
* Multi-agency support
* Performance tracking per staff

---

# 🧠 Filosofi Project

Sekilas Task dibangun dengan prinsip:

> **"Manajemen tugas bukan soal kontrol, tapi soal kejelasan dan tanggung jawab."**

Tujuan utama sistem ini adalah:

* Mempermudah koordinasi
* Mengurangi miskomunikasi
* Meningkatkan produktivitas tim agensi

---

# 👨‍💻 Developer

Developed by
**Muhammad Aziz**
Sekilas Digital Agency
