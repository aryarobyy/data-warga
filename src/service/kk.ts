import "server-only";
import * as kkRepo from "@/repository/kk";
import { KartuKeluarga } from "@/model/kk";

export const createKK = async (data: KartuKeluarga) => {
  const existingKK = await kkRepo.GetByNomorKk(data.nomor_kk);
  if (existingKK) {
    throw new Error(`Kartu Keluarga dengan nomor ${data.nomor_kk} sudah ada`);
  }

  return await kkRepo.Create(data);
};

export const updateKK = async (id: string, data: Partial<KartuKeluarga>) => {
  const existing = await kkRepo.GetById(id);
  if (!existing) {
    throw new Error("Kartu Keluarga tidak ditemukan");
  }

  if (data.nomor_kk && data.nomor_kk !== existing.nomor_kk) {
    const duplicate = await kkRepo.GetByNomorKk(data.nomor_kk);
    if (duplicate) {
      throw new Error(`Kartu Keluarga dengan nomor ${data.nomor_kk} sudah ada`);
    }
  }

  return await kkRepo.Update(data, id);
};

export const getKKById = async (id: string) => {
  const kk = await kkRepo.GetById(id);
  if (!kk) throw new Error("Kartu Keluarga tidak ditemukan");
  return kk;
};

export const getAllKK = async () => {
  return await kkRepo.GetMany();
};

export const deleteKK = async (id: string) => {

  const existing = await kkRepo.GetById(id);

  if (!existing) {

    throw new Error("Kartu Keluarga tidak ditemukan");

  }

  return await kkRepo.Delete(id);

};
