import {Injectable, inject} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {combineLatest, delay, map, Observable} from "rxjs";
import {Album, AlbumWithPhotos} from "../model/album";
import {Post} from "../model/post";
import {Photo} from "../model/photo";
import {User} from "../model/user";
import {Params} from "@angular/router";
import {FilterHelper, GetCollectionParams} from "../model/getCollectionFilter";

export interface Collection<T> {
  items: T[];
  count: number;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private readonly httpClient = inject(HttpClient);

  parseCollectionParamsToQueryParams(params: GetCollectionParams): Params {
    return FilterHelper.toQueryParams(params);
  }

  parseQueryParamsToCollectionParams(params: Params = {}): GetCollectionParams {
    return FilterHelper.parseQueryParams(params);
  }

  getPosts(params?: GetCollectionParams): Observable<Collection<Post>> {
    const url = 'https://jsonplaceholder.typicode.com/posts/';
    return this.httpClient.get<Post[]>(url).pipe(
      delay(500),
      map((posts: Post[]) => {
        return this.filterAndSliceCollection(posts, params);
      })
    );
  }

  getPost(id: number): Observable<Post> {
    const url = 'https://jsonplaceholder.typicode.com/posts/' + id;
    return this.httpClient.get<Post>(url).pipe(
      delay(500),
    );
  }

  getAlbums(params?: GetCollectionParams): Observable<Collection<Album>> {
    const url = 'https://jsonplaceholder.typicode.com/albums/';
    return this.httpClient.get<Album[]>(url).pipe(
      delay(500),
      map((albums: Album[]) => {
        return this.filterAndSliceCollection(albums, params);
      })
    );
  }

  getAlbumsWithPhotos(params?: GetCollectionParams): Observable<Collection<AlbumWithPhotos>> {
    // const url = 'https://jsonplaceholder.typicode.com/albums/';
    return combineLatest([
      this.getAlbums(params),
      this.getPhotos()
    ])
      .pipe(
        delay(500),
        map(([albumsCollection, photosCollection]: [Collection<Album>, Collection<Photo>]) => {
          const collection: Collection<Album> = this.filterAndSliceCollection(albumsCollection.items, params);
          return {
            count: collection.count,
            items: collection.items.map((a: Album) => {
              return {
                ...a,
                photos: photosCollection ? photosCollection.items.filter((p: Photo) => p.albumId === a.id).slice(0, 4) : [] // todo move to params
              } as AlbumWithPhotos;
            })
          };
        })
      );
  }

  getAlbum(id: number): Observable<Album> {
    const url = 'https://jsonplaceholder.typicode.com/albums/' + id;
    return this.httpClient.get<Album>(url);
  }

  getPhotos(params?: GetCollectionParams): Observable<Collection<Photo>> {
    const url = 'https://jsonplaceholder.typicode.com/photos/';
    return this.httpClient.get<Photo[]>(url).pipe(
      delay(500),
      map((photos: Photo[]) => {
        return this.filterAndSliceCollection(photos, params);
      })
    );
  }

  getPhoto(id: number): Observable<Photo> {
    const url = 'https://jsonplaceholder.typicode.com/photos/' + id;
    return this.httpClient.get<Photo>(url).pipe(
      delay(500)
    );
  }

  getLastPhotos(number: number) {
    const url = 'https://jsonplaceholder.typicode.com/photos/';
    return this.httpClient.get<Photo[]>(url).pipe(
      map((photos: Photo[]) => {
        photos.slice(photos.length - number)
      })
    );
  }

  getUsers(): Observable<User[]> {
    const url = 'https://jsonplaceholder.typicode.com/users/';
    return this.httpClient.get<User[]>(url);
  }

  getUser(id: number): Observable<User> {
    const url = 'https://jsonplaceholder.typicode.com/users/' + id;
    return this.httpClient.get<User>(url);
  }

  private filterAndSliceCollection<T>(items: T[], params: GetCollectionParams): Collection<T> {
    let result = items;
    params?.filters?.forEach((filter) => {
      if (filter.expression === '' || filter.expression === undefined) {
        return;
      }
      switch (filter.operator) {
        case "ct": {
          result = result.filter(p => p[filter.fieldName as keyof T].toString().includes(filter.expression));
          break;
        }
        case "eq": {
          result = result.filter(p => p[filter.fieldName as keyof T].toString() === filter.expression);
          break
        }
      }
    })
    const count = result.length;
    if ((params?.pageNumber || params?.pageNumber === 0) && params?.pageSize) {
      const start = params.pageSize * params.pageNumber;
      result = result.slice(start, (start + params.pageSize));
    }
    return {items: result, count};
  }


}
