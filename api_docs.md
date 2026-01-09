# Dokumentasi API

## 1. Authentication

### Register User

- **URL:** `/api/auth/register`
- **Method:** `POST`
- **Body (JSON):**
  ```json
  {
    "username": "admin123",
    "password": "securepassword"
  }
  ```

### Login User

- **URL:** `/api/auth/login`
- **Method:** `POST`
- **Body (JSON):**
  ```json
  {
    "username": "admin123",
    "password": "securepassword"
  }
  ```

---

## 2. User Management

### Get All Users

- **URL:** `/api/user`
- **Method:** `GET`

### Get User Detail

- **URL:** `/api/user/[id]`
- **Method:** `GET`

---

## 3. Kartu Keluarga (KK)

### Get All KK

- **URL:** `/api/kk`
- **Method:** `GET`

### Create KK

- **URL:** `/api/kk`
- **Method:** `POST`
- **Body (JSON):**
  ```json
  {
    "nomor_kk": "3275000000000001",
    "alamat": "Jl. Mawar No. 10",
    "rt": "001",
    "rw": "002",
    "desa_kelurahan": "Padurenan",
    "kecamatan": "Mustika Jaya",
    "kabupaten_kota": "Bekasi",
    "kode_pos": "17156",
    "provinsi": "Jawa Barat",
    "status_rumah": "Milik Sendiri"
  }
  ```

### Get KK Detail (Termasuk list Warga)

- **URL:** `/api/kk/[id]`
- **Method:** `GET`

### Update KK

- **URL:** `/api/kk/[id]`
- **Method:** `PUT`
- **Body (JSON):** (Kirim field yang mau dibah aja)
  ```json
  {
    "alamat": "Jl. Melati No. 5",
    "rt": "005"
  }
  ```

### Delete KK

- **URL:** `/api/kk/[id]`
- **Method:** `DELETE`

---

## 4. Warga

### Get All Warga

- **URL:** `/api/warga`
- **Method:** `GET`

### Create Warga

- **URL:** `/api/warga`
- **Method:** `POST`
- **Body (JSON):**
  ```json
  {
    "nik": "3275123456780001",
    "nama_lengkap": "Budi Santoso",
    "jenis_kelamin": "LAKI_LAKI",
    "hubungan_dalam_keluarga": "KEPALA_KELUARGA",
    "tempat_lahir": "Bekasi",
    "tanggal_lahir": "1980-01-01T00:00:00.000Z",
    "agama": "Islam",
    "pendidikan": "S1",
    "pekerjaan": "Karyawan Swasta",
    "status_perkawinan": "KAWIN",
    "kewarganegaraan": "WNI",
    "nomor_paspor": null,
    "nomor_kitas_kitap": "-",
    "nama_ayah": "Ayah Budi",
    "nama_ibu": "Ibu Budi",
    "status_warga": "AKTIF",
    "kartu_keluarga_id": "uuid-kk-yang-valid"
  }
  ```
  _Catatan: `jenis_kelamin`, `hubungan_dalam_keluarga`, `status_perkawinan`, `status_warga` harus sama kayak ENUM._

### Get Warga Detail

- **URL:** `/api/warga/[id]`
- **Method:** `GET`

### Update Warga

- **URL:** `/api/warga/[id]`
- **Method:** `PUT`
- **Body (JSON):** (Kirim field yang ingin diubah saja)
  ```json
  {
    "pendidikan": "S2",
    "pekerjaan": "Wiraswasta"
  }
  ```

### Delete Warga

- **URL:** `/api/warga/[id]`
- **Method:** `DELETE`

---

## 5. Family (Transactional Update)

### Update Family Data

- **URL:** `/api/family/[kkId]`
- **Method:** `PUT`
- **Body (JSON):**

  ```json
  {
    "kkData": {
      "alamat": "Jl. Baru No. 99"
    },
    "wargaList": [
      {
        "id": "uuid-warga-lama",
        "nama_lengkap": "Budi Santoso Update",
        "pendidikan": "S3"
      },
      {
        "nik": "3275999999990001",
        "nama_lengkap": "Anak Baru",
        "jenis_kelamin": "LAKI_LAKI",
        "hubungan_dalam_keluarga": "ANAK",
        "tempat_lahir": "Bekasi",
        "tanggal_lahir": "2020-01-01T00:00:00.000Z",
        "agama": "Islam",
        "pendidikan": "Belum Sekolah",
        "pekerjaan": "Belum Bekerja",
        "status_perkawinan": "BELUM_KAWIN",
        "kewarganegaraan": "WNI",
        "nomor_kitas_kitap": "-",
        "nama_ayah": "Budi Santoso",
        "nama_ibu": "Istri Budi",
        "kartu_keluarga_id": "uuid-kk-ini"
      }
    ]
  }
  ```
