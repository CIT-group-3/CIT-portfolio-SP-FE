import type {
  Page as PageDto,
  PersonBookmarkDto,
  TitleBookmarkDto,
} from "../types/api.ts";
import {
  toPersonBookmark,
  toTitleBookmark,
  type PersonBookmark,
  type TitleBookmark,
} from "../models/bookmark.ts";
import { ApiError, apiDelete, apiGet, apiPost } from "./api.ts";

export type BookmarkKind = "media" | "person";

function bookmarksPath(kind: BookmarkKind): string {
  return kind === "media" ? "/users/me/bookmarks/media" : "/users/me/bookmarks/people";
}

export async function getTitleBookmarks(): Promise<TitleBookmark[]> {
  const dto = await apiGet<PageDto<TitleBookmarkDto>>("/users/me/bookmarks/media");
  return dto.items.map(toTitleBookmark);
}

export async function getPersonBookmarks(): Promise<PersonBookmark[]> {
  const dto = await apiGet<PageDto<PersonBookmarkDto>>("/users/me/bookmarks/people");
  return dto.items.map(toPersonBookmark);
}

// The backend answers 404 when the title or person is not bookmarked.
export async function isBookmarked(kind: BookmarkKind, id: string): Promise<boolean> {
  try {
    await apiGet(`${bookmarksPath(kind)}/${encodeURIComponent(id)}`);
    return true;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return false;
    }
    throw error;
  }
}

export async function addBookmark(kind: BookmarkKind, id: string): Promise<void> {
  const body = kind === "media" ? { mediaId: id } : { personId: id };
  await apiPost(bookmarksPath(kind), body);
}

export async function removeBookmark(kind: BookmarkKind, id: string): Promise<void> {
  await apiDelete(`${bookmarksPath(kind)}/${encodeURIComponent(id)}`);
}
