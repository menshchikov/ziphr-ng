import {Routes} from "@angular/router";
import {provideEffects} from "@ngrx/effects";
import {provideState} from "@ngrx/store";
import {postsEffects} from "./store/posts.effects";
import {postsFeature} from "./store/posts.reducer";

export const POSTS_ROUTES: Routes = [
  {
    path: '',
    providers: [
      provideState(postsFeature),
      provideEffects(postsEffects),
    ],
    children: [
      {
        path: '',
        loadComponent: () => import('./components/posts/posts.component').then(m => m.PostsComponent),
      },
      {
        path: ":id",
        loadComponent: () => import('./components/post/post.component').then(m => m.PostComponent)
      },
      {
        path: '**',
        loadComponent: () => import('../utils/components/not-found/not-found.component').then(m => m.NotFoundComponent),
      },
    ]
  },
]
