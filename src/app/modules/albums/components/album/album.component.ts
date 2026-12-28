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
} from "../../store/album.actions";
import {
  selectAlbumAlbum,
  selectAlbumAlbumId,
  selectAlbumIsLoading,
  selectAlbumPageNumber,
  selectAlbumPhotos,
  selectAlbumPhotosFilter,
  selectAlbumTotalPages,
  selectAlbumError
} from "../../store/album.selectors";
import {GetCollectionFilter} from "../../../../model/getCollectionFilter";
import { PaginatorComponent } from '../../../utils/components/paginator/paginator.component';
import { ErrorMsgComponent } from '../../../utils/components/error-msg/error-msg.component';
import { RouterLink } from '@angular/router';
import {LoadingSpinnerComponent} from "../../../utils/components/loading-spinner/loading-spinner.component";

@Component({
    selector: 'app-album',
    templateUrl: './album.component.html',
    styleUrls: ['./album.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
  imports: [
    RouterLink,
    ErrorMsgComponent,
    PaginatorComponent,
    LoadingSpinnerComponent,
  ],
})
export class AlbumComponent implements OnInit {
  private readonly store = inject(Store);
  pageNum = this.store.selectSignal(selectAlbumPageNumber);
  pagesTotalCount = this.store.selectSignal(selectAlbumTotalPages);
  error = this.store.selectSignal(selectAlbumError);

  album = this.store.selectSignal(selectAlbumAlbum);
  photos = this.store.selectSignal(selectAlbumPhotos);
  photosFilter = this.store.selectSignal(selectAlbumPhotosFilter);
  isLoading = this.store.selectSignal(selectAlbumIsLoading);
  albumId = this.store.selectSignal(selectAlbumAlbumId);

  ngOnInit(): void {
    this.store.dispatch(init());
  }

  setFilterExpression($event: Event) {
    const target = ($event.currentTarget) as HTMLInputElement;
    const expression = target.value;
    const filter: GetCollectionFilter = {...this.photosFilter(), expression};
    this.store.dispatch(setFilter({filter}));
  }

  pageChanged($event: number) {
    this.store.dispatch(setPageNum({pageNum: $event}));
  }
}
