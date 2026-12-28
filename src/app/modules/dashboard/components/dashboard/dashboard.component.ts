import {
  ChangeDetectionStrategy,
  Component,
  computed,
  OnInit, inject
} from '@angular/core';
import {RouterLink} from '@angular/router';
import {Store} from "@ngrx/store";
import {init} from "../../store/dashboard.actions";
import {
  selectDashboardIsLoading,
  selectDashboardState
} from "../../store/dashboard.selectors";
import {ErrorMsgComponent} from '../../../utils/components/error-msg/error-msg.component';
import {LoadingSpinnerComponent} from "../../../utils/components/loading-spinner/loading-spinner.component";

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    ErrorMsgComponent,
    RouterLink,
    LoadingSpinnerComponent,
  ],
})
export class DashboardComponent implements OnInit {
  private readonly store = inject(Store);
  readonly isLoading = this.store.selectSignal(selectDashboardIsLoading);
  readonly state = this.store.selectSignal(selectDashboardState);

  readonly error = computed(() => this.state().error);

  ngOnInit(): void {
    this.store.dispatch(init());
  }

}
