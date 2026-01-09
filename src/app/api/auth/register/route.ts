export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { Success, Error } from "@/component/utils/response";
import { registerUser } from "@/service/user";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = await registerUser(body);
    return Success(data);
  } catch (error) {
    return Error(error, 400);
  }
}