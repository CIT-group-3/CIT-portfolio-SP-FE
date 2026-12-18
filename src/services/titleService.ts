import type { TitleDetailsDto } from "../types/api.ts";
import { toTitle, type Title } from "../models/title.ts";
import { apiGet } from "./api.ts";

export async function getTitle(id: string): Promise<Title> {
  const dto = await apiGet<TitleDetailsDto>(
    `/titles/${encodeURIComponent(id)}`,
  );
  return toTitle(dto);
}
