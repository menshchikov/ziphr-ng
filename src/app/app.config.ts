import {ApplicationConfig} from "@angular/core";
import {provideRouter} from "@angular/router";
import {provideHttpClient} from "@angular/common/http";
import {APP_ROUTES} from "./app.routes";
import {provideStoreDevtools} from "@ngrx/store-devtools";
import {provideStore} from "@ngrx/store";
import {provideEffects} from "@ngrx/effects";
import {provideRouterStore, routerReducer} from "@ngrx/router-store";

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(APP_ROUTES),
    provideHttpClient(),

    provideStore({
      router: routerReducer,
    }),
    provideRouterStore(),
    provideEffects(),

    provideStoreDevtools({
      maxAge: 25,
      logOnly: false,
      autoPause: true,
      trace: true,
      traceLimit: 75,
      connectInZone: true // If set to true, the connection is established within the Angular zone
    })
  ]
}
