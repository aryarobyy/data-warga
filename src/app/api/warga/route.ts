import { getAllWarga, createWarga } from "@/service/warga";
import { Success, Error } from "@/component/utils/response";

export async function GET() {
  const data = await getAllWarga();
  return Success(data);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = await createWarga(body);
    return Success(data);
  } catch (error) {
    return Error(error, 400);
  }
}