import {
  ActionCreator,
  createAction,
  props,
} from '@ngrx/store';
import { Post } from "../../../model/post";
import {
  Collection
} from "../../../services/data.service";
import {GetCollectionFilter, GetCollectionParams} from "../../../model/getCollectionFilter";

export const init = createAction(
  '[Posts] init',
);

export const getPosts = createAction(
  '[Posts] getPosts',
  props<{ getCollectionParams: GetCollectionParams}>()
);

export const setPosts = createAction(
  '[Posts] setPosts',
  props<{ postsCollection: Collection<Post> }>()
);

export const setFilter = createAction(
  '[Posts] setFilter',
  props<{ filter: GetCollectionFilter}>()
)

export const setPageNum = createAction(
  '[Posts] setPageNum',
  props<{ pageNum: number}>()
)

export const setError = createAction(
  '[Posts] setError',
  props<{ error: Error}>()
)

export const initStateFromQueryParams = createAction(
  '[Posts] initStateFromQueryParams',
  props<{ getCollectionParams: GetCollectionParams}>()
)

type ExtractActionPayloadType<Type> = (Type extends ActionCreator<any, infer V> ? V : never) extends (p: infer T) => infer T & any ? T : never
export type GetPostsType = ExtractActionPayloadType<typeof getPosts>;
export type SetFilterType = ExtractActionPayloadType<typeof setFilter>;
