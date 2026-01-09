import "server-only";
import * as kkRepo from "@/repository/kk";
import { KartuKeluarga } from "@/model/kk";
import { WargaModel } from "@/model/warga";

export const updateFamilyData = async (
  kkId: string,
  kkData: Partial<KartuKeluarga>,
  wargaList: (Partial<WargaModel> & { id?: string })[]
) => {
  const existingKK = await kkRepo.GetById(kkId);
  if (!existingKK) {
    throw new Error("Kartu Keluarga tidak ditemukan");
  }

  if (kkData.nomor_kk && kkData.nomor_kk !== existingKK.nomor_kk) {
    const duplicate = await kkRepo.GetByNomorKk(kkData.nomor_kk);
    if (duplicate) {
      throw new Error(`Kartu Keluarga dengan nomor ${kkData.nomor_kk} sudah ada`);
    }
  }

  return await kkRepo.UpdateWithWarga(kkId, kkData, wargaList);
};
