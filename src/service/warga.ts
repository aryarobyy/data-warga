import "server-only";
import * as wargaRepo from "@/repository/warga";
import * as kkRepo from "@/repository/kk";
import { WargaModel } from "@/model/warga";

export const createWarga = async (data: WargaModel) => {
  const existingWarga = await wargaRepo.GetByNik(data.nik);
  if (existingWarga) {
    throw new Error(`Warga dengan NIK ${data.nik} sudah ada`);
  }

  const kk = await kkRepo.GetById(data.kartu_keluarga_id);
  if (!kk) {
    throw new Error("ID Kartu Keluarga tidak ditemukan");
  }

  return await wargaRepo.Create(data);
};

export const updateWarga = async (id: string, data: Partial<WargaModel>) => {
  const existing = await wargaRepo.GetById(id);
  if (!existing) {
    throw new Error("Warga tidak ditemukan");
  }

  if (data.nik && data.nik !== existing.nik) {
    const duplicate = await wargaRepo.GetByNik(data.nik);
    if (duplicate) {
      throw new Error(`Warga dengan NIK ${data.nik} sudah ada`);
    }
  }

  return await wargaRepo.Update(data, id);
};

export const getWargaById = async (id: string) => {
  const warga = await wargaRepo.GetById(id);
  if (!warga) throw new Error("Warga tidak ditemukan");
  return warga;
};

export const getWargaByKK = async (kkId: string) => {
  return await wargaRepo.GetByKkId(kkId);
};

export const getAllWarga = async () => {
  return await wargaRepo.GetMany();
};

export const deleteWarga = async (id: string) => {
  const existing = await wargaRepo.GetById(id);
  if (!existing) {
    throw new Error("Warga tidak ditemukan");
  }
  return await wargaRepo.Delete(id);
};

