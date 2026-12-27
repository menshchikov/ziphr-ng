import {AlbumsComponent} from './components/albums/albums.component';
import {AlbumComponent} from './components/album/album.component';
import {provideState} from "@ngrx/store";
import {provideEffects} from "@ngrx/effects";
import {albumsEffects} from "./store/albums.effects";
import {
  albumsFeature,
} from "./store/albums.reducer";
import {NotFoundComponent} from "../utils/components/not-found/not-found.component";
import {albumEffects} from "./store/album.effects";
import {
  albumFeature,
} from "./store/album.reducer";

export const ALBUMS_ROUTES = [
  {
    path: '',
    providers: [
      provideState(albumsFeature),
      provideEffects(albumsEffects)
    ],
    component: AlbumsComponent,
  },
  {
    path: ':id',
    providers: [
      provideState(albumFeature),
      provideEffects(albumEffects)
    ],
    component: AlbumComponent
  },
  {path: '**', component: NotFoundComponent}
];
