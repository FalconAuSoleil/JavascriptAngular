import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Flickr {
  private apiUrl = 'https://www.flickr.com/services/feeds/photos_public.gne';

  constructor(private http: HttpClient) {}

  searchPhotos(motCle: string) {
    const url = `${this.apiUrl}?tags=${motCle}&format=json&nojsoncallback=1`;
    return this.http.get(url);
  }
}