import {Routes} from "@angular/router";
import {NotFoundComponent} from "./modules/utils/components/not-found/not-found.component";

export const APP_ROUTES: Routes = [
  {
    path: 'dashboard',
    loadChildren: () => import('./modules/dashboard/dashboard.routes').then(m => m.DASHBOARD_ROUTES),
  },
  {
    path: 'posts',
    loadChildren: () => import('./modules/posts/posts.routes').then(m => m.POSTS_ROUTES),
  },
  {
    path: 'albums',
    loadChildren: () => import('./modules/albums/albums.routes').then(m => m.ALBUMS_ROUTES),
  },
  {
    path: 'photos',
    loadChildren: () => import('./modules/photos/photos.routes').then(m => m.PHOTOS_ROUTES),
  },
  {
    path: 'users',
    loadChildren: () => import('./modules/users/users.routes').then(m => m.USERS_ROUTES),
  },
  {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
  {path: '**', component: NotFoundComponent,},
];
