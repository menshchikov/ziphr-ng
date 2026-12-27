import {createFeature, createReducer, on} from '@ngrx/store';
import * as PhotosActions from './photos.actions';
import {Photo} from "../../../model/photo";
import {GetCollectionFilter} from "../../../model/getCollectionFilter";

export const photosFeatureKey = 'photos';
export const PHOTOS_PAGE_SIZE = 8;

export interface PhotosState {
  photos: Photo[];
  isLoading: boolean;
  filter: GetCollectionFilter;
  pageNumber: number;
  totalCount: number;
  error: Error | null;
}

export const initialState: PhotosState = {
  photos: [],
  isLoading: false,
  filter: {fieldName: 'albumId', expression: '', operator: 'eq'},
  pageNumber: 0,
  totalCount: 0,
  error: null,
};

export const photosReducer = createReducer(
  initialState,
  on(PhotosActions.init, (state): PhotosState => state),
  on(PhotosActions.getPhotos, (state, action): PhotosState => {
    return {
      ...state,
      isLoading: true,
      photos: [],
      error: null,
    }
  }),
  on(PhotosActions.initStateFromQueryParams, (state, action): PhotosState => {
    return {
      ...state,
      filter: action.getCollectionParams.filters[0],
      pageNumber: action.getCollectionParams.pageNumber,
    }
  }),
  on(PhotosActions.setPhotos, (state, action) => {
    return {
      ...state,
      isLoading: false,
      photos: action.photosCollection?.items || [],
      totalCount: action.photosCollection ? Math.ceil(action.photosCollection.count / PHOTOS_PAGE_SIZE) : 0,
    }
  }),
  on(PhotosActions.setError, (state, action): PhotosState => {
    return {
      ...state,
      isLoading: false,
      error: action.error,
    }
  }),
  on(PhotosActions.setFilter, (state, action): PhotosState => {
    return {
      ...state,
      filter: action.filter,
      pageNumber: 0,
    }
  }),
  on(PhotosActions.setPageNum, (state, action): PhotosState => {
    return {
      ...state,
      pageNumber: action.pageNum,
    }
  }),
);

export const photosFeature = createFeature({
  name: photosFeatureKey,
  reducer: photosReducer
});
