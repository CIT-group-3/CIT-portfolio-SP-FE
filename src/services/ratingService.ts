import type { Page as PageDto, RatingDto } from "../types/api.ts";
import { toUserRating, type UserRating } from "../models/rating.ts";
import { ApiError, apiGet, apiPost, apiPut } from "./api.ts";

export async function getMyRatings(): Promise<UserRating[]> {
  const dto = await apiGet<PageDto<RatingDto>>("/users/me/ratings");
  return dto.items.map(toUserRating);
}

// The user's rating of a title, or null if they have not rated it.
export async function getMyRating(titleId: string): Promise<number | null> {
  try {
    const dto = await apiGet<RatingDto>(`/users/me/ratings/${encodeURIComponent(titleId)}`);
    return dto.rating;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

export async function addRating(titleId: string, rating: number): Promise<void> {
  await apiPost("/users/me/ratings", { mediaId: titleId, rating });
}

export async function updateRating(titleId: string, rating: number): Promise<void> {
  await apiPut(`/users/me/ratings/${encodeURIComponent(titleId)}`, { rating });
}
