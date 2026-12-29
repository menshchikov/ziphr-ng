import {
  NgbDropdown,
  NgbDropdownToggle,
  NgbDropdownMenu,
  NgbDropdownButtonItem,
  NgbDropdownItem
} from '@ng-bootstrap/ng-bootstrap';
import {RouterLink} from '@angular/router';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit, inject
} from '@angular/core';
import {Store} from "@ngrx/store";
import {
  init,
  setFilter,
  setPageNum
} from '../../store/posts.actions';
import {
  selectPostsError,
  selectPostsFilter,
  selectPostsIsLoading,
  selectPostsPageNumber,
  selectPostsPosts,
  selectPostsTotalPages
} from "../../store/posts.selectors";
import {ErrorMsgComponent} from '../../../utils/components/error-msg/error-msg.component';
import {PaginatorComponent} from '../../../utils/components/paginator/paginator.component';
import {LoadingSpinnerComponent} from "../../../utils/components/loading-spinner/loading-spinner.component";

@Component({
  selector: 'app-posts',
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    RouterLink,
    NgbDropdown,
    NgbDropdownToggle,
    NgbDropdownMenu,
    NgbDropdownButtonItem,
    NgbDropdownItem,
    PaginatorComponent,
    ErrorMsgComponent,
    LoadingSpinnerComponent
  ]
})
export class PostsComponent implements OnInit {
  private readonly store = inject(Store);
  readonly isLoading = this.store.selectSignal(selectPostsIsLoading);
  readonly posts = this.store.selectSignal(selectPostsPosts);
  readonly filter = this.store.selectSignal(selectPostsFilter);
  readonly pageNum = this.store.selectSignal(selectPostsPageNumber);
  readonly pages = this.store.selectSignal(selectPostsTotalPages);
  readonly error = this.store.selectSignal(selectPostsError);

  ngOnInit(): void {
    this.store.dispatch(init());
  }

  setFilterField(fieldName: string, operator: 'eq' | 'ct') {
    const filter = {...this.filter(), fieldName, operator};
    this.store.dispatch(setFilter({filter}));
  }

  setFilterExpression($event: Event) {
    const target = ($event.currentTarget) as HTMLInputElement;
    const expression = target.value;
    const filter = {...this.filter(), expression};
    this.store.dispatch(setFilter({filter}));
  }

  pageChanged($event: number) {
    this.store.dispatch(setPageNum({pageNum: $event}));
  }
}
