import type { RatingDto } from "../types/api.ts";
import { idFromUri } from "./uri.ts";

// A rating the logged-in user has given a title.
export interface UserRating {
  titleId: string;
  title: string;
  rating: number;
}

export function toUserRating(dto: RatingDto): UserRating {
  return {
    titleId: idFromUri(dto.title.uri),
    title: dto.title.name,
    rating: dto.rating,
  };
}
