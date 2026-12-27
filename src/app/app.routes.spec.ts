import {TestBed, waitForAsync} from '@angular/core/testing';
import {provideRouter, Router} from "@angular/router";
import {Location} from "@angular/common";
import {provideStore} from "@ngrx/store";
import {provideEffects} from "@ngrx/effects";
import {provideHttpClient} from "@angular/common/http";
import {provideHttpClientTesting} from "@angular/common/http/testing";
import {AppComponent} from './app.component';
import {APP_ROUTES} from "./app.routes";

describe('AppRouting', () => {
  let router: Router;
  let location: Location;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AppComponent
      ],
      providers: [
        provideRouter(APP_ROUTES),
        provideStore(),
        provideEffects(),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    location = TestBed.inject(Location);
  });
  it('/dashboard', waitForAsync(() => {
    router.navigate(["/dashboard"]).then(() => {
      expect(location.path()).toBe("/dashboard");
    });
  }));
  it('/any notFound', waitForAsync(() => {
    router.navigate(["/any"]).then(() => {
      const notFound = getNotFoundComponent();
      expect(notFound).toBeDefined();
      expect(location.path()).toBe("/any");
    });
  }));

  function getNotFoundComponent() {
    let fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const componentElement = fixture.nativeElement as HTMLElement;
    return componentElement.querySelector('.notfound') as HTMLElement;
  }

  it('/dashboard/any notFound', waitForAsync(() => {
    router.navigate(["/dashboard/any"]).then(() => {
      const notFound = getNotFoundComponent();
      expect(notFound).toBeDefined();
      expect(location.path()).toBe("/dashboard/any");
    });
  }));
  it('/ to /dashboard', waitForAsync(() => {
    router.navigate(["/"]).then(() => {
      expect(location.path()).toBe("/dashboard");
    });
  }));
  it('/posts', waitForAsync(() => {
    router.navigate(["/posts"]).then(() => {
      expect(location.path()).toBe("/posts");
    });
  }));
  it('/posts/5', waitForAsync(() => {
    router.navigate(["/posts/5"]).then(() => {
      expect(location.path()).toBe("/posts/5");
    });
  }));
  it('/posts/5/any notFound', waitForAsync(() => {
    router.navigate(["/posts/5/any"]).then(() => {
      const notFound = getNotFoundComponent();
      expect(notFound).toBeDefined();
      expect(location.path()).toBe("/posts/5/any");
    });
  }));
  it('/albums', waitForAsync(() => {
    router.navigate(["/albums"]).then(() => {
      expect(location.path()).toBe("/albums");
    });
  }));
  it('/albums/5', waitForAsync(() => {
    router.navigate(["/albums/5"]).then(() => {
      expect(location.path()).toBe("/albums/5");
    });
  }));
  it('/albums/5/any notFound', waitForAsync(() => {
    router.navigate(["/albums/5/any"]).then(() => {
      const notFound = getNotFoundComponent();
      expect(notFound).toBeDefined();
      expect(location.path()).toBe("/albums/5/any");
    });
  }));
  it('/photos', waitForAsync(() => {
    router.navigate(["/photos"]).then(() => {
      expect(location.path()).toBe("/photos");
    });
  }));
  it('/photos/5', waitForAsync(() => {
    router.navigate(["/photos/5"]).then(() => {
      expect(location.path()).toBe("/photos/5");
    });
  }));
  it('/photos/5/any notFound', waitForAsync(() => {
    router.navigate(["/photos/5/any"]).then(() => {
      const notFound = getNotFoundComponent();
      expect(notFound).toBeDefined();
      expect(location.path()).toBe("/photos/5/any");
    });
  }));
  it('/users/5', waitForAsync(() => {
    router.navigate(["/users/5"]).then(() => {
      expect(location.path()).toBe("/users/5");
    });
  }));
  it('/users/5/any notFound', waitForAsync(() => {
    router.navigate(["/users/5/any"]).then(() => {
      const notFound = getNotFoundComponent();
      expect(notFound).toBeDefined();
      expect(location.path()).toBe("/users/5/any");
    });
  }));
  it('/users notFound', waitForAsync(() => {
    router.navigate(["/users"]).then(() => {
      const notFound = getNotFoundComponent();
      expect(notFound).toBeDefined();
      expect(location.path()).toBe("/users");
    });
  }));

});
