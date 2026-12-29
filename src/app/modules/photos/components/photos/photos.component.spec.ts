import {provideHttpClient, withInterceptorsFromDi} from '@angular/common/http';
import {provideRouter} from "@angular/router";
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {provideMockStore} from "@ngrx/store/testing";
import {provideHttpClientTesting} from "@angular/common/http/testing";
import {initialState, photosFeatureKey} from "../../store/photos.reducer";
import {PhotosComponent} from './photos.component';
import {DataService} from "../../../../services/data.service";
import {PHOTOS_ROUTES} from "../../photos.routes";

describe('PhotosComponent', () => {
  let component: PhotosComponent;
  let fixture: ComponentFixture<PhotosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhotosComponent],
      providers: [
        DataService,
        provideMockStore({initialState: {[photosFeatureKey]: initialState}}),
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
        provideRouter(PHOTOS_ROUTES),
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PhotosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
