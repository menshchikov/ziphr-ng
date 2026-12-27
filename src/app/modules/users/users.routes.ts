import {Routes} from "@angular/router";
import {UserComponent} from './components/user/user.component';
import {NotFoundComponent} from "../utils/components/not-found/not-found.component";

export const USERS_ROUTES: Routes = [
  {path: ':id', component: UserComponent},
  {path: '**', component: NotFoundComponent,},
];
