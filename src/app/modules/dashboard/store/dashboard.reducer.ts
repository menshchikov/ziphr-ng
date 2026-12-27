import {createFeature, createReducer, on} from '@ngrx/store';
import {Post} from "../../../model/post";
import {Photo} from "../../../model/photo";
import {setState} from "./dashboard.actions";

export const dashboardFeatureKey = 'dashboard';

export interface DashboardState {
  isLoading: boolean;
  postsCount: number;
  albumsCount: number;
  photosCount: number;
  latestPosts: Post[];
  latestPhotos: Photo[];
  error: Error | null;
}

export const initialState: DashboardState = {
  albumsCount: 0,
  isLoading: true,
  latestPhotos: [],
  latestPosts: [],
  photosCount: 0,
  postsCount: 0,
  error: null,
};

export const dashboardReducer = createReducer(
  initialState,
  on(setState, (state, {state: newState}): DashboardState => ({
    ...newState,
    isLoading: false
  }))
);

export const dashboardFeature = createFeature({
  name: dashboardFeatureKey,
  reducer: dashboardReducer
})
