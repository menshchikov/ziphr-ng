import {provideRouter} from "@angular/router";
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {HttpClient, HttpHandler} from "@angular/common/http";
import {PostComponent} from './post.component';
import {DataService} from "../../../../services/data.service";
import {POSTS_ROUTES} from "../../posts.routes";

describe('PostComponent', () => {
  let component: PostComponent;
  let fixture: ComponentFixture<PostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostComponent],
      providers: [
        DataService,
        HttpClient,
        HttpHandler,
        provideRouter(POSTS_ROUTES)
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
