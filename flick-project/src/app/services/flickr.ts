import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';

export interface Photo {
  title: string;
  author: string;
  date_taken: string;
  media: { m: string };
  link: string;
  tags: string;
}

@Injectable({
  providedIn: 'root'
})
export class Flickr {
  private apiUrl = 'https://www.flickr.com/services/feeds/photos_public.gne';

  photos$ = new Subject<Photo[]>();

  constructor(private http: HttpClient) {}

  searchPhotos(motCle: string) {
    const url = `${this.apiUrl}?tags=${motCle}&format=json&nojsoncallback=1`;
    return this.http.get<{ items: Photo[] }>(url);
  }
}