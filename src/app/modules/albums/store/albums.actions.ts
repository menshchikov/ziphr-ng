import {
  ActionCreator,
  createAction,
  props
} from '@ngrx/store';
import {
  Collection
} from "../../../services/data.service";
import {
  AlbumWithPhotos
} from "../../../model/album";
import {GetCollectionFilter, GetCollectionParams} from "../../../model/getCollectionFilter";

export const init = createAction(
  '[Albums] init',
);

export const getAlbumsWithPhotos = createAction(
  '[Albums] getAlbumsWithPhotos',
  props<{ getCollectionParams: GetCollectionParams }>()
);

export const setAlbumsWithPhotos = createAction(
  '[Albums] setAlbumsWithPhotos',
  props<{ collection: Collection<AlbumWithPhotos> }>()
);

export const setFilter = createAction(
  '[Albums] setFilter',
  props<{ filter: GetCollectionFilter}>()
)

export const setPageNum = createAction(
  '[Albums] setPageNum',
  props<{ pageNum: number}>()
)

export const initStateFromQueryParams = createAction(
  '[Albums] initStateFromQueryParams',
  props<{ getCollectionParams: GetCollectionParams}>()
)
export const setError = createAction(
  '[Albums] setError',
  props<{ error: Error}>()
)

type ExtractActionPayloadType<Type> = (Type extends ActionCreator<any, infer V> ? V : never) extends (p: infer T) => infer T & any ? T : never
export type GetAlbumsType = ExtractActionPayloadType<typeof getAlbumsWithPhotos>;
export type SetFilterType = ExtractActionPayloadType<typeof setFilter>

