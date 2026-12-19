import type {
  CoPlayerDto,
  Page as PageDto,
  PersonDetailsDto,
} from "../types/api.ts";
import { toPage, type Page } from "../models/page.ts";
import {
  toPerson,
  toPersonSummary,
  type Person,
  type PersonSummary,
} from "../models/person.ts";
import { apiGet } from "./api.ts";

const PAGE_SIZE = 6;

export async function getPerson(id: string): Promise<Person> {
  const dto = await apiGet<PersonDetailsDto>(
    `/people/${encodeURIComponent(id)}`,
  );
  return toPerson(dto);
}

// People who most often appear in the same titles (1-D.6). The backend finds
// the person by their name.
export async function getCoPlayers(
  name: string,
  page: number,
): Promise<Page<PersonSummary>> {
  const dto = await apiGet<PageDto<CoPlayerDto>>(
    `/people/coplayers?name=${encodeURIComponent(name)}&page=${page}&pageSize=${PAGE_SIZE}`,
  );
  return toPage(dto, toPersonSummary);
}
