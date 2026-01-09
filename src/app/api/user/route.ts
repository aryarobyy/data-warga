import { getAllUsers } from "@/service/user";
import { Success } from "@/component/utils/response";

export async function GET() {
  const data = await getAllUsers();
  return Success(data);
}