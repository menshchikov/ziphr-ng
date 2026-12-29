import {Component, OnInit, inject} from '@angular/core';
import {ActivatedRoute, RouterLink} from "@angular/router";
import {
  catchError,
  finalize,
  of,
  take
} from "rxjs";
import {HttpErrorResponse} from "@angular/common/http";
import {ErrorMsgComponent} from '../../../utils/components/error-msg/error-msg.component';
import {NotFoundComponent} from '../../../utils/components/not-found/not-found.component';
import {Photo,} from "../../../../model/photo";
import {DataService} from "../../../../services/data.service";
import {LoadingSpinnerComponent} from "../../../utils/components/loading-spinner/loading-spinner.component";

@Component({
  selector: 'app-photo',
  templateUrl: './photo.component.html',
  styleUrls: ['./photo.component.scss'],
  standalone: true,
  imports: [RouterLink, NotFoundComponent, ErrorMsgComponent, LoadingSpinnerComponent]
})
export class PhotoComponent implements OnInit {
  photoIdStr: string;
  photo?: Photo;
  isLoading = true;
  error?: HttpErrorResponse;

  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly dataService = inject(DataService);

  ngOnInit(): void {
    this.photoIdStr = this.activatedRoute.snapshot.params['id'];
    const photoId = parseInt(this.photoIdStr, 10);
    this.dataService.getPhoto(photoId)
      .pipe(take(1),
        catchError(err => {
          this.error = err;
          return of(undefined);
        }),
        finalize(() => this.isLoading = false),
      )
      .subscribe(photo => {
        this.photo = photo;
      })
  }

}
