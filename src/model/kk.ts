import { WargaModel } from "./warga";

export interface KartuKeluarga {
  id?: string;
  nomor_kk: string;
  alamat: string;
  rt: string;
  rw: string;
  desa_kelurahan: string;
  kecamatan: string;
  kabupaten_kota: string;
  kode_pos: string;
  provinsi: string;
  status_rumah: string;
  warga?: WargaModel[];
  created_at?: Date;
  updated_at?: Date;
}
