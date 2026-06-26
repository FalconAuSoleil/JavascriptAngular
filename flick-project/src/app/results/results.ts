import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PhotoDetail } from '../photo-detail/photo-detail';

@Component({
  selector: 'app-results',
  imports: [CommonModule, PhotoDetail],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results {
  @Input() photos: any[] = [];              // liste de photos recu depuis Search
  @Input() getUrl!: (photo: any) => string; // fonction pour construire l'URL d'une photo

  photoSelectionnee: any = null; // photo ou l'utilisateur a clique
  mode = 'grille';               // mode d'affichage : grille ou slider
  index = 0;                     // index de la photo affichee en mode slider

  // Stocke la photo cliquee pour l'afficher dans PhotoDetail
  onPhotoClick(photo: any) {
    this.photoSelectionnee = photo;
  }

  // Passe a la photo precedente dans le slider
  Precedent() {
    if (this.index > 0) { 
      this.index--;
    }
  }

  // Passe a la photo suivante dans le slider
  Suivant() {
    if (this.index < this.photos.length - 1) {
      this.index++;
    } 
  }

  // Convertit un timestamp en date lisible
  getDate(timestamp: string): string {
    return new Date(parseInt(timestamp) * 1000).toLocaleDateString('fr-FR');
  }
}