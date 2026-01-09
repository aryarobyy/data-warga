import { loginUser } from "@/service/user";
import { Success, Error } from "@/component/utils/response";

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();
    const data = await loginUser(username, password);
    return Success(data);
  } catch (error) {
    return Error(error, 401);
  }
}
