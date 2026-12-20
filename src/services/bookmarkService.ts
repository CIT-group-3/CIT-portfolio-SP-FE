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
import { apiDelete, apiGet, apiPost } from "./api.ts";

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

// Only checks the newest 100 bookmarks (the backend's max page size).
export async function isBookmarked(kind: BookmarkKind, id: string): Promise<boolean> {
  if (kind === "media") {
    const dto = await apiGet<PageDto<TitleBookmarkDto>>("/users/me/bookmarks/media?pageSize=100");
    return dto.items.some((item) => toTitleBookmark(item).id === id);
  }

  const dto = await apiGet<PageDto<PersonBookmarkDto>>("/users/me/bookmarks/people?pageSize=100");
  return dto.items.some((item) => toPersonBookmark(item).id === id);
}

export async function addBookmark(kind: BookmarkKind, id: string): Promise<void> {
  const body = kind === "media" ? { mediaId: id } : { personId: id };
  await apiPost(bookmarksPath(kind), body);
}

export async function removeBookmark(kind: BookmarkKind, id: string): Promise<void> {
  await apiDelete(`${bookmarksPath(kind)}/${encodeURIComponent(id)}`);
}
