import { getAllKK, createKK } from "@/service/kk";
import { Success, Error } from "@/component/utils/response";

export async function GET() {
  const data = await getAllKK();
  return Success(data);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = await createKK(body);
    return Success(data);
  } catch (error) {
    return Error(error, 400);
  }
}