import { WargaModel } from "@/model/warga";
import prisma from "@/prisma/prisma";

const p = prisma.warga;

export const Create = async (data: WargaModel) => {
  const user = await p.create({
    data: data,
  });
  return user;
};

export const GetById = async (id: string) => {
  const user = await p.findUnique({
    where: { id: id },
  });
  return user;
};

export const GetByNik = async (nik: string) => {
  const user = await p.findUnique({
    where: { nik: nik },
  });
  return user;
};

export const GetByKkId = async (kkId: string) => {
  const users = await p.findMany({
    where: { kartu_keluarga_id: kkId },
  });
  return users;
};

export const GetMany = async () => {
  const users = await p.findMany();

  return users;
};

export const Update = async (data: Partial<WargaModel>, id: string) => {
  const user = await p.update({
    where: { id: id },
    data: data,
  });
  return user;
};

export const Delete = async (id: string) => {
  const data = await p.delete({
    where: { id: id },
  });
  return data;
};
