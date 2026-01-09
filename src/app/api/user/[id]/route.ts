import { getUserById } from "@/service/user";
import { Success, Error } from "@/component/utils/response";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const data = await getUserById(id);
    return Success(data);
  } catch (error) {
    return Error(error, 404);
  }
}