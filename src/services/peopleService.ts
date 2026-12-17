import type { PersonDetailsDto } from "../types/api.ts";
import { toPerson, type Person } from "../models/person.ts";
import { apiGet } from "./api.ts";

export async function getPerson(id: string): Promise<Person> {
  const dto = await apiGet<PersonDetailsDto>(
    `/people/${encodeURIComponent(id)}`,
  );
  return toPerson(dto);
}
