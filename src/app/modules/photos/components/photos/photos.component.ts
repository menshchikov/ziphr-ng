import {Component, inject, OnInit} from '@angular/core';
import {Store} from "@ngrx/store";
import {
  NgbDropdown,
  NgbDropdownToggle,
  NgbDropdownMenu,
  NgbDropdownButtonItem,
  NgbDropdownItem
} from '@ng-bootstrap/ng-bootstrap';
import {RouterLink} from '@angular/router';
import {
  init,
  setFilter,
  setPageNum
} from '../../store/photos.actions';
import {
  selectPhotosError,
  selectPhotosFilter,
  selectPhotosIsLoading,
  selectPhotosPageNum,
  selectPhotosPhotos,
  selectPhotosTotalCount
} from "../../store/photos.selectors";
import {GetCollectionFilter} from "../../../../model/getCollectionFilter";
import {ErrorMsgComponent} from '../../../utils/components/error-msg/error-msg.component';
import {PaginatorComponent} from '../../../utils/components/paginator/paginator.component';
import {LoadingSpinnerComponent} from "../../../utils/components/loading-spinner/loading-spinner.component";

@Component({
  selector: 'app-photos',
  templateUrl: './photos.component.html',
  styleUrls: ['./photos.component.scss'],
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
export class PhotosComponent implements OnInit {
  private readonly store = inject(Store);
  readonly filter = this.store.selectSignal(selectPhotosFilter);
  readonly isLoading = this.store.selectSignal(selectPhotosIsLoading);
  readonly photos = this.store.selectSignal(selectPhotosPhotos);
  readonly error = this.store.selectSignal(selectPhotosError);
  readonly currentPageNum = this.store.selectSignal(selectPhotosPageNum);
  readonly totalCount = this.store.selectSignal(selectPhotosTotalCount);

  ngOnInit(): void {
    this.store.dispatch(init());
  }

  setFilterExpression($event: Event) {
    const target = ($event.currentTarget) as HTMLInputElement;
    const expression = target.value;
    const filter: GetCollectionFilter = {...this.filter(), expression};
    this.store.dispatch(setFilter({filter}));
  }

  setFilterField(filterField: string, operator: 'eq' | 'ct') {
    const filter: GetCollectionFilter = {...this.filter(), fieldName: filterField, operator};
    this.store.dispatch(setFilter({filter}));
  }

  pageChange($event: number) {
    this.store.dispatch(setPageNum({pageNum: $event}));
  }
}
