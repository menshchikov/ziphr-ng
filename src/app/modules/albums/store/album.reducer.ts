import {  createReducer, on } from '@ngrx/store';
import {
  getAlbum,
  getPhotos,
  init,
  initStateFromQueryParams,
  setAlbum,
  setFilter,
  setPageNum,
  setPhotos,
} from "./album.actions";
import {
  Album,
} from "../../../model/album";
import { Photo } from "../../../model/photo";
import { HttpErrorResponse } from "@angular/common/http";
import {GetCollectionFilter} from "../../../model/getCollectionFilter";

export const albumFeatureKey = 'album';

export const ALBUM_PHOTOS_PAGE_SIZE = 8;

export interface AlbumState {
  isAlbumLoading: boolean,
  isPhotosLoading: boolean,
  albumId: number,
  album: Album,
  photos: Photo[],
  photosFilter: GetCollectionFilter,
  totalCount: number,
  currentPageNum: number,
  error: HttpErrorResponse,
}

export const initialState: AlbumState = {
  isAlbumLoading: false,
  isPhotosLoading: false,
  albumId: 0,
  album: undefined,
  photos: [],
  photosFilter: { fieldName: 'title', expression: '', operator: 'ct' },
  totalCount: 0,
  currentPageNum: 0,
  error: undefined,
};

export const albumReducer = createReducer(
  initialState,
  on(init,(state ): AlbumState => ({
    ...state,
    isAlbumLoading: true,
    isPhotosLoading: true,
    error: undefined,
  })),
  on(setFilter, (state, action): AlbumState => ({
    ...state,
    photosFilter: action.filter,
    currentPageNum: 0,
  })),
  on(setPageNum, (state, { pageNum}): AlbumState => ({
    ...state,
    currentPageNum: pageNum,
  })),
  on(getAlbum, (state, action): AlbumState => ({
    ...state,
    albumId: action.albumId,
    album: undefined,
    error: undefined,
    isAlbumLoading: true,
  })),
  on(setAlbum, (state, action): AlbumState => ({
    ...state,
    album: action.album,
    error: action.error,
    isAlbumLoading: false,
  })),
  on(getPhotos, (state, action): AlbumState => ({
    ...state,
    photos: undefined,
    error: undefined,
    isPhotosLoading: true,
  })),
  on(setPhotos, (state, action): AlbumState => ({
    ...state,
    photos: action.photos.items,
    totalCount: Math.ceil(action.photos.count / ALBUM_PHOTOS_PAGE_SIZE),
    error: action.error,
    isPhotosLoading: false,
  })),
  on(initStateFromQueryParams, (state, action): AlbumState => ({
    ...state,
    photosFilter: action.getCollectionParams?.filters[0],
    currentPageNum: action.getCollectionParams.pageNumber,
  }))
);
