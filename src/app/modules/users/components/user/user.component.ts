import {Component, OnInit, inject} from '@angular/core';
import {ActivatedRoute, RouterLink} from "@angular/router";
import {
  catchError,
  combineLatest,
  finalize,
  of,
  take
} from "rxjs";
import {HttpErrorResponse} from "@angular/common/http";
import {GetCollectioanParams} from "../../../../model/getCollectionFilter";
import {ErrorMsgComponent} from '../../../utils/components/error-msg/error-msg.component';
import {NotFoundComponent} from '../../../utils/components/not-found/not-found.component';
import {User,} from "../../../../model/user";
import {Album,} from "../../../../model/album";
import {Post} from "../../../../model/post";
import {DataService} from "../../../../services/data.service";
import {LoadingSpinnerComponent} from "../../../utils/components/loading-spinner/loading-spinner.component";

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss'],
  standalone: true,
  imports: [
    RouterLink,
    NotFoundComponent,
    ErrorMsgComponent,
    LoadingSpinnerComponent
  ]
})
export class UserComponent implements OnInit {
  user: User;
  isLoading = false;
  userId: number;
  albums: Album[] = [];
  posts: Post[] = [];
  error: HttpErrorResponse;

  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly dataService = inject(DataService);

  ngOnInit(): void {
    this.isLoading = true;
    const userIdStr = this.activatedRoute.snapshot.params['id'];
    this.userId = parseInt(userIdStr, 10);
    const getAlbumsParams: GetCollectionParams = {
      pageSize: 5,
      pageNumber: 0,
      filters: [{fieldName: 'userId', expression: userIdStr, operator: 'eq'}]
    }
    const getPostsParams: GetCollectionParams = {
      pageSize: 5,
      pageNumber: 0,
      filters: [{fieldName: 'userId', expression: userIdStr, operator: 'eq'}]
    }

    combineLatest([
      this.dataService.getUser(this.userId),
      this.dataService.getAlbums(getAlbumsParams),
      this.dataService.getPosts(getPostsParams),
    ]).pipe(take(1),
      catchError(err => {
        this.error = err;
        return of(undefined);
      }),
      finalize(() => this.isLoading = false),
    )
      .subscribe(([user, albumsCollection, postsCollection]) => {
        this.user = user;
        this.albums = albumsCollection.items;
        this.posts = postsCollection.items;
        this.isLoading = false;
      });

  }

}
