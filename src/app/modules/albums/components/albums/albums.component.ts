import {Component, OnInit, inject} from '@angular/core';
import {Store} from "@ngrx/store";
import {
  selectAlbumsAlbumsWithPhotos,
  selectAlbumsFilter,
  selectAlbumsIsLoading,
  selectAlbumsPageNumber,
  selectAlbumsTotalPages,
  selectAlbumsError
} from "../../store/albums.selectors";
import {
  init,
  setFilter,
  setPageNum
} from "../../store/albums.actions";

import {GetCollectionFilter} from "../../../../model/getCollectionFilter";
import {ErrorMsgComponent} from '../../../utils/components/error-msg/error-msg.component';
import {PaginatorComponent} from '../../../utils/components/paginator/paginator.component';
import {
  NgbDropdown,
  NgbDropdownToggle,
  NgbDropdownMenu,
  NgbDropdownButtonItem,
  NgbDropdownItem
} from '@ng-bootstrap/ng-bootstrap';
import {RouterLink} from '@angular/router';
import {LoadingSpinnerComponent} from "../../../utils/components/loading-spinner/loading-spinner.component";

@Component({
  selector: 'app-albums',
  templateUrl: './albums.component.html',
  styleUrls: ['./albums.component.scss'],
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
export class AlbumsComponent implements OnInit {
  private readonly store$ = inject(Store);
  readonly filter = this.store$.selectSignal(selectAlbumsFilter);
  readonly albums = this.store$.selectSignal(selectAlbumsAlbumsWithPhotos);
  readonly isLoading = this.store$.selectSignal(selectAlbumsIsLoading);
  readonly pageNum = this.store$.selectSignal(selectAlbumsPageNumber);
  readonly pages = this.store$.selectSignal(selectAlbumsTotalPages);
  readonly error = this.store$.selectSignal(selectAlbumsError)

  ngOnInit(): void {
    this.store$.dispatch(init());
  }

  setFilterField(filterField: string, operator: 'eq' | 'ct') {
    const collectionFilter: GetCollectionFilter = {...this.filter(), fieldName: filterField, operator};
    this.store$.dispatch(setFilter({filter: collectionFilter}));
  }

  setFilterExpression($event: Event) {
    const target = ($event.currentTarget) as HTMLInputElement;
    const expression = target.value;
    const collectionFilter: GetCollectionFilter = {...this.filter(), expression};
    this.store$.dispatch(setFilter({filter: collectionFilter}));
  }

  changePage($event: number) {
    this.store$.dispatch(setPageNum({pageNum: $event}));
  }
}
