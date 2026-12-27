import {ComponentFixture, TestBed} from '@angular/core/testing';

import {AlbumsComponent} from './albums.component';
import {provideMockStore} from "@ngrx/store/testing";
import {albumsFeatureKey, initialState} from "../../store/albums.reducer";
import {provideRouter} from "@angular/router";
import {ALBUMS_ROUTES} from "../../albums.routes";

describe('AlbumsComponent', () => {
  let component: AlbumsComponent;
  let fixture: ComponentFixture<AlbumsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlbumsComponent],
      providers: [
        provideMockStore({initialState: {[albumsFeatureKey]: initialState}}),
        provideRouter(ALBUMS_ROUTES)
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AlbumsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
