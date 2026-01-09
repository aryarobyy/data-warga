import { getWargaById, updateWarga, deleteWarga } from "@/service/warga";
import { Success, Error } from "@/component/utils/response";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const data = await getWargaById(id);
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
    const data = await updateWarga(id, body);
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
    const data = await deleteWarga(id);
    return Success(data);
  } catch (error) {
    return Error(error, 400);
  }
}