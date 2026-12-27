import {Routes} from "@angular/router";
import {provideState} from "@ngrx/store";
import {provideEffects} from "@ngrx/effects";
import {dashboardEffects} from './store/dashboard.effects';
import {dashboardFeature} from "./store/dashboard.reducer";
import {DashboardComponent} from './components/dashboard/dashboard.component';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: DashboardComponent,
    providers: [
      provideState(dashboardFeature),
      provideEffects(dashboardEffects),
    ],
  }
]
