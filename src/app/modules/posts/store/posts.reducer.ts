import {createFeature, createReducer, on} from '@ngrx/store';
import {Post} from "../../../model/post";
import {
  getPosts,
  init,
  initStateFromQueryParams,
  setFilter,
  setPageNum,
  setPosts,
  setError
} from "./posts.actions";
import {GetCollectionFilter} from "../../../model/getCollectionFilter";

export const postsFeatureKey = 'posts';
export const POSTS_PAGE_SIZE = 5;

export interface PostsState {
  isLoading: boolean;
  posts: Post[];
  pageNumber: number;
  filter: GetCollectionFilter;
  error: Error | null;
  totalPages: number;
}

export const initialState: PostsState = {
  posts: [],
  filter: {fieldName: "userId", expression: '', operator: 'eq'},
  isLoading: true,
  pageNumber: 0,
  error: null,
  totalPages: 0,
};

export const postsReducer = createReducer(
  initialState,
  on(init, (state): PostsState => ({
    ...state,
  })),
  on(setFilter, (state, action): PostsState => ({
    ...state,
    filter: action.filter,
    pageNumber: 0,
  })),
  on(setPageNum, (state, {pageNum}): PostsState => ({
    ...state,
    pageNumber: pageNum,
  })),
  on(getPosts, (state, action): PostsState => ({
    ...state,
    posts: [],
    error: null,
    isLoading: true,
  })),
  on(setPosts, (state, {postsCollection}): PostsState => ({
    ...state,
    posts: postsCollection.items,
    totalPages: Math.ceil(postsCollection.count / POSTS_PAGE_SIZE),
    isLoading: false,
  })),
  on(setError, (state, {error}): PostsState => ({
    ...state,
    error: error,
    isLoading: false,
  })),
  on(initStateFromQueryParams, (state, action): PostsState => ({
    ...state,
    filter: action.getCollectionParams.filters[0],
    pageNumber: action.getCollectionParams.pageNumber,
  }))
);

export const postsFeature = createFeature({
  name: postsFeatureKey,
  reducer: postsReducer,
});
