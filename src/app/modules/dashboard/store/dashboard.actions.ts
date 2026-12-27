import {
  createAction,
  props
} from '@ngrx/store';
import { DashboardState } from "./dashboard.reducer";

export const init = createAction(
  '[Dashboard] init',
);

export const setState = createAction(
  '[Dashboard] setState',
  props<{ state: DashboardState }>()
);
