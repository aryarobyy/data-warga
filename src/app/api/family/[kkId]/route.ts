import { updateFamilyData } from "@/service/family";
import { Success, Error } from "@/component/utils/response";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ kkId: string }> },
) {
  try {
    const { kkId } = await params;
    const { kkData, wargaList } = await request.json();
    const result = await updateFamilyData(kkId, kkData, wargaList);
    return Success(result);
  } catch (error) {
    return Error(error, 400);
  }
}