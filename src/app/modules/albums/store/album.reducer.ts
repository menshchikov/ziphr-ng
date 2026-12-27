import {createFeature, createReducer, on} from '@ngrx/store';
import {
  getAlbum,
  getPhotos,
  init,
  initStateFromQueryParams,
  setAlbum,
  setFilter,
  setPageNum,
  setPhotos,
  setError
} from "./album.actions";
import {
  Album,
} from "../../../model/album";
import { Photo } from "../../../model/photo";
import {GetCollectionFilter} from "../../../model/getCollectionFilter";

export const albumFeatureKey = 'album';

export const ALBUM_PHOTOS_PAGE_SIZE = 8;

export interface AlbumState {
  isAlbumLoading: boolean,
  isPhotosLoading: boolean,
  albumId: number,
  album: Album | null,
  photos: Photo[],
  photosFilter: GetCollectionFilter,
  totalCount: number,
  currentPageNum: number,
  error: Error | null,
}

export const initialState: AlbumState = {
  isAlbumLoading: true,
  isPhotosLoading: true,
  albumId: 0,
  album: null,
  photos: [],
  photosFilter: { fieldName: 'title', expression: '', operator: 'ct' },
  totalCount: 0,
  currentPageNum: 0,
  error: null,
};

export const albumReducer = createReducer(
  initialState,
  on(init,(state ): AlbumState => ({
    ...state,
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
    album: null,
    error: null,
    isAlbumLoading: true,
  })),
  on(setAlbum, (state, action): AlbumState => ({
    ...state,
    album: action.album,
    isAlbumLoading: false,
  })),
  on(getPhotos, (state, action): AlbumState => ({
    ...state,
    photos: null,
    error: null,
    isPhotosLoading: true,
  })),
  on(setPhotos, (state, action): AlbumState => ({
    ...state,
    photos: action.photos.items,
    totalCount: Math.ceil(action.photos.count / ALBUM_PHOTOS_PAGE_SIZE),
    isPhotosLoading: false,
  })),
  on(setError, (state, action): AlbumState => ({
    ...state,
    error: action.error,
  })),
  on(initStateFromQueryParams, (state, action): AlbumState => ({
    ...state,
    photosFilter: action.getCollectionParams?.filters[0],
    currentPageNum: action.getCollectionParams.pageNumber,
  }))
);

export const albumFeature = createFeature({
  name: albumFeatureKey,
  reducer: albumReducer
});
