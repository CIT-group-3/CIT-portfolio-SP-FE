import type { Page as PageDto } from "../types/api.ts";

// One page of any paged list from the backend.
export interface Page<T> {
  items: T[];
  page: number;
  totalPages: number;
  totalItems: number;
}

// The caller decides how each item is mapped, e.g. toPage(dto, toTitleSearchResult).
export function toPage<Dto, T>(
  dto: PageDto<Dto>,
  mapItem: (item: Dto) => T,
): Page<T> {
  return {
    items: dto.items.map(mapItem),
    page: dto.pagination.page,
    totalPages: dto.pagination.totalPages,
    totalItems: dto.pagination.totalItems,
  };
}
