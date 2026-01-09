import { getKKById, updateKK, deleteKK } from "@/service/kk";
import { Success, Error } from "@/component/utils/response";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const data = await getKKById(id);
    return Success(data);
  } catch (error) {
    return Error(error, 404);
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const data = await updateKK(id, body);
    return Success(data);
  } catch (error) {
    return Error(error, 400);
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const data = await deleteKK(id);
    return Success(data);
  } catch (error) {
    return Error(error, 400);
  }
}