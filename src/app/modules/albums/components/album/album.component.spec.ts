import {HttpClient, HttpHandler} from "@angular/common/http";
import {provideMockStore} from "@ngrx/store/testing";
import {provideRouter} from "@angular/router";
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {AlbumComponent} from './album.component';
import {DataService} from "../../../../services/data.service";
import {albumFeatureKey, initialState} from "../../store/album.reducer";
import {ALBUMS_ROUTES} from "../../albums.routes";

describe('AlbumComponent', () => {
  let component: AlbumComponent;
  let fixture: ComponentFixture<AlbumComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlbumComponent],
      providers: [
        DataService,
        HttpClient,
        HttpHandler,
        provideMockStore({initialState: {[albumFeatureKey]: initialState}}),
        provideRouter(ALBUMS_ROUTES),
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AlbumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
