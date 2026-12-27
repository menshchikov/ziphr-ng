import {Component} from '@angular/core';
import {RouterLinkActive, RouterLink} from '@angular/router';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  standalone: true,
  imports: [RouterLinkActive, RouterLink]
})
export class MenuComponent {

  constructor() { }

}
