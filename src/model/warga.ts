import { HubunganKeluarga, JenisKelamin, StatusPerkawinan, StatusWarga } from "@prisma/client";

export interface WargaModel {
  id?: string;
  nik: string;
  nama_lengkap: string;
  jenis_kelamin: JenisKelamin;
  hubungan_dalam_keluarga: HubunganKeluarga;
  tempat_lahir: string;
  tanggal_lahir: Date;
  agama: string;
  pendidikan: string;
  pekerjaan: string;
  status_perkawinan: StatusPerkawinan;
  kewarganegaraan: string;
  nomor_paspor?: string;
  nomor_kitas_kitap: string;
  nama_ayah: string;
  nama_ibu: string;
  status_warga?: StatusWarga;
  kartu_keluarga_id: string;
  created_at?: Date;
  updated_at?: Date;
}