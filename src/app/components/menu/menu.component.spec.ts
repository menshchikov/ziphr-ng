import {ComponentFixture, TestBed} from '@angular/core/testing';
import {provideRouter, RouterLinkActive} from "@angular/router";
import {APP_ROUTES} from "../../app.routes";
import {MenuComponent} from './menu.component';

describe('MenuComponent', () => {
  let component: MenuComponent;
  let fixture: ComponentFixture<MenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuComponent, RouterLinkActive],
      providers: [provideRouter(APP_ROUTES)]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
