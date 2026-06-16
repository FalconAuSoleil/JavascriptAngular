import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';  
import { Flickr } from '../services/flickr';

@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  mot_cle = "";

  constructor(private flickrService: Flickr) {}

  Rechercher() {
      this.flickrService.searchPhotos(this.mot_cle).subscribe((data: any) => {
      console.log(data);  // ← ouvre F12 dans le navigateur pour voir les photos
    });
  }
}
