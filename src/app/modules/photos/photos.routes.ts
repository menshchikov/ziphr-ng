import {PhotosComponent} from './components/photos/photos.component';
import {PhotoComponent} from './components/photo/photo.component';
import {Routes} from "@angular/router";
import {NotFoundComponent} from "../utils/components/not-found/not-found.component";
import {provideState} from '@ngrx/store';
import {provideEffects} from '@ngrx/effects';
import {PhotosEffects} from './store/photos.effects';
import {photosFeature} from "./store/photos.reducer";


export const PHOTOS_ROUTES: Routes = [
  {path: '', component: PhotosComponent, providers: [provideState(photosFeature), provideEffects(PhotosEffects)]},
  {path: ':id', component: PhotoComponent},
  {path: '**', component: NotFoundComponent,},
];
