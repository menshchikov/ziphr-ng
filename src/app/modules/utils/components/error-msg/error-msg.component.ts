import {
  Component,
  Input
} from '@angular/core';

@Component({
  selector: 'app-error-msg',
  templateUrl: './error-msg.component.html',
  styleUrls: ['./error-msg.component.scss'],
  standalone: true,
})
export class ErrorMsgComponent {
  @Input({required: true}) error!: Error;
}
