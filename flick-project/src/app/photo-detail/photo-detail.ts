import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Flickr } from '../services/flickr';

@Component({
  selector: 'app-photo-detail',
  imports: [CommonModule],
  templateUrl: './photo-detail.html',
  styleUrl: './photo-detail.css',
})
export class PhotoDetail implements OnChanges {
  @Input() photo: any = null;

  photosAuteur: any[] = [];
  commentaires: any[] = [];
  localisation: any = null;

  constructor(private flickrService: Flickr) {}

  ngOnChanges() {
    if (!this.photo) return;

    // Photos de l'auteur
    this.flickrService.getPhotosByAuteur(this.photo.owner).subscribe((data: any) => {
      this.photosAuteur = data.photos.photo;
    });

    // Commentaires
    this.flickrService.getCommentaires(this.photo.id).subscribe((data: any) => {
      this.commentaires = data.comments?.comment || [];
    });

    // Localisation
    this.flickrService.getLocalisation(this.photo.id).subscribe({
      next: (data: any) => {
        this.localisation = data.photo?.location || null;
      },
      error: () => {
        this.localisation = null; // pas toutes les photos ont une localisation
      }
    });
  }

  fermer() {
    this.photo = null;
  }
}