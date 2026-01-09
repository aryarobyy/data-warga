-- CreateTable
CREATE TABLE `User` (
    `id` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `password_hash` VARCHAR(191) NOT NULL,
    `last_login_at` DATETIME(3) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `User_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `KartuKeluarga` (
    `id` VARCHAR(191) NOT NULL,
    `nomor_kk` VARCHAR(191) NOT NULL,
    `alamat` VARCHAR(191) NOT NULL,
    `rt` VARCHAR(191) NOT NULL DEFAULT '06',
    `rw` VARCHAR(191) NOT NULL DEFAULT '07',
    `desa_kelurahan` VARCHAR(191) NOT NULL DEFAULT 'Padurenan',
    `kecamatan` VARCHAR(191) NOT NULL DEFAULT 'Mustika jaya',
    `kabupaten_kota` VARCHAR(191) NOT NULL DEFAULT 'Bekasi',
    `kode_pos` VARCHAR(191) NOT NULL DEFAULT '17156',
    `provinsi` VARCHAR(191) NOT NULL DEFAULT 'Jawa Barat',
    `status_rumah` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `KartuKeluarga_nomor_kk_key`(`nomor_kk`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Warga` (
    `id` VARCHAR(191) NOT NULL,
    `nik` VARCHAR(191) NOT NULL,
    `nama_lengkap` VARCHAR(191) NOT NULL,
    `jenis_kelamin` ENUM('LAKI_LAKI', 'PEREMPUAN') NOT NULL,
    `hubungan_dalam_keluarga` ENUM('KEPALA_KELUARGA', 'ISTRI', 'ANAK', 'LAINNYA') NOT NULL,
    `tempat_lahir` VARCHAR(191) NOT NULL,
    `tanggal_lahir` DATETIME(3) NOT NULL,
    `agama` VARCHAR(191) NOT NULL,
    `pendidikan` VARCHAR(191) NOT NULL,
    `pekerjaan` VARCHAR(191) NOT NULL,
    `status_perkawinan` ENUM('BELUM_KAWIN', 'KAWIN', 'CERAI_HIDUP', 'CERAI_MATI') NOT NULL,
    `kewarganegaraan` VARCHAR(191) NOT NULL DEFAULT 'WNI',
    `nomor_paspor` VARCHAR(191) NULL,
    `nomor_kitas_kitap` VARCHAR(191) NOT NULL,
    `nama_ayah` VARCHAR(191) NOT NULL,
    `nama_ibu` VARCHAR(191) NOT NULL,
    `status_warga` ENUM('AKTIF', 'PINDAH', 'MENINGGAL') NOT NULL DEFAULT 'AKTIF',
    `kartu_keluarga_id` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Warga_nik_key`(`nik`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Warga` ADD CONSTRAINT `Warga_kartu_keluarga_id_fkey` FOREIGN KEY (`kartu_keluarga_id`) REFERENCES `KartuKeluarga`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
