import {
  createAction,
  props
} from '@ngrx/store';
import { DashboardState } from "./dashboard.reducer";

export const init = createAction(
  '[Dashboard] init',
);

export const setState = createAction(
  '[Dashboard] setData',
  props<{ state: DashboardState }>()
);
