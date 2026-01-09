import { KartuKeluarga } from "@/model/kk";
import { WargaModel } from "@/model/warga";
import { Prisma } from "@prisma/client";
import prisma from "@/prisma/prisma";

const p = prisma.kartuKeluarga;

export const Create = async (data: KartuKeluarga) => {
  const { warga, ...dataToCreate } = data;
  const user = await p.create({
    data: dataToCreate,
  });
  return user;
};

export const GetById = async (id: string) => {
  const user = await p.findUnique({
    where: { id: id },
    include: {
      warga: true,
    },
  });
  return user;
};

export const GetMany = async () => {
  const users = await p.findMany();

  return users;
};

export const GetByNomorKk = async (noKk: string) => {
  const user = await p.findUnique({
    where: { nomor_kk: noKk },
    include: {
      warga: true,
    },
  });
  return user;
};

export const Update = async (data: Partial<KartuKeluarga>, id: string) => {
  const { warga, ...dataToUpdate } = data;
  const user = await p.update({
    where: { id: id },
    data: dataToUpdate,
  });
  return user;
};

export const UpdateWithWarga = async (
  kkId: string,
  kkData: Partial<KartuKeluarga>,
  wargaList: (Partial<WargaModel> & { id?: string })[],
) => {
  return await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
    const { warga, ...kkDataToUpdate } = kkData;
    const updatedKK = await tx.kartuKeluarga.update({
      where: { id: kkId },
      data: kkDataToUpdate,
    });

    for (const w of wargaList) {
      const { id, ...wData } = w;
      if (id) {
        await tx.warga.update({
          where: { id: id },
          data: wData,
        });
      } else {
        await tx.warga.create({
          data: { ...wData, kartu_keluarga_id: kkId } as Prisma.WargaUncheckedCreateInput,
        });
      }
    }

    return updatedKK;
  });
};

export const Delete = async (id: string) => {
  const data = await p.delete({
    where: { id: id },
  });
  return data;
};
