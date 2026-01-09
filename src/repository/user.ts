import { User } from "@/model/user";
import prisma from "@/prisma/prisma";

const p = prisma.user;

export const Create = async (data: User) => {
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

export const GetByUsername = async (username: string) => {
  const user = await p.findUnique({
    where: { username: username },
  });
  return user;
};

export const GetMany = async () => {
  const users = await p.findMany();

  return users;
};

export const Update = async (data: Partial<User>, id: string) => {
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
