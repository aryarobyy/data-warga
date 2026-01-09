import "server-only";
import * as userRepo from "@/repository/user";
import { User } from "@/model/user";

export const registerUser = async (data: User) => {
  const existingUser = await userRepo.GetByUsername(data.username);
  if (existingUser) {
    throw new Error("Username sudah digunakan");
  }

  const newUser = await userRepo.Create(data);
  return newUser;
};

export const loginUser = async (username: string, password: string) => {
  const user = await userRepo.GetByUsername(username);
  if (!user) {
    throw new Error("Username atau password salah");
  }

  if (user.password !== password) {
    throw new Error("Username atau password salah");
  }

  return user;
};

export const getAllUsers = async () => {
  return await userRepo.GetMany();
};

export const getUserById = async (id: string) => {
  const user = await userRepo.GetById(id);
  if (!user) throw new Error("User tidak ditemukan");
  return user;
};

