import {createReducer, on} from '@ngrx/store';
import {
  init,
  initStateFromQueryParams,
  setFilter,
  setPageNum,
  setAlbumsWithPhotos,
  getAlbumsWithPhotos,
  setError
} from "./albums.actions";
import {AlbumWithPhotos} from "../../../model/album";
import {GetCollectionFilter} from "../../../model/getCollectionFilter";

export const albumsFeatureKey = 'albums';
export const ALBUMS_PAGE_SIZE = 5;

export interface AlbumsState {
  isLoading: boolean;
  albumsWithPhotos: AlbumWithPhotos[];
  pageNumber: number;
  filter: GetCollectionFilter;
  error?: Error;
  totalPages: number;
}

export const initialState: AlbumsState = {
  albumsWithPhotos: [],
  filter: {fieldName: "userId", expression: '', operator: 'eq'},
  isLoading: true,
  pageNumber: 0,
  error: undefined,
  totalPages: 0,
};

export const albumsReducer = createReducer(
  initialState,
  on(init, (state): AlbumsState => ({
    ...state,
  })),
  on(setFilter, (state, action): AlbumsState => ({
    ...state,
    filter: action.filter,
    pageNumber: 0,
  })),
  on(setPageNum, (state, {pageNum}): AlbumsState => ({
    ...state,
    pageNumber: pageNum,
  })),
  on(getAlbumsWithPhotos, (state, action): AlbumsState => ({
    ...state,
    albumsWithPhotos: [],
    error: undefined,
    isLoading: true,
  })),
  on(setAlbumsWithPhotos, (state, action): AlbumsState => ({
    ...state,
    albumsWithPhotos: action.collection.items,
    totalPages: Math.ceil(action.collection.count / ALBUMS_PAGE_SIZE),
    isLoading: false,
  })),
  on(setError, (state, action): AlbumsState => ({
    ...state,
    error: action.error,
    isLoading: false,
  })),
  on(initStateFromQueryParams, (state, action): AlbumsState => ({
    ...state,
    filter: action.getCollectionParams?.filters[0],
    pageNumber: action.getCollectionParams.pageNumber,
  }))
);
