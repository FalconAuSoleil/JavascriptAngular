import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Flickr } from '../services/flickr';
import { Filter, Filtres } from '../filter/filter';
import { Results } from '../results/results';

@Component({
  selector: 'app-search',
  imports: [FormsModule, CommonModule, Filter, Results],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  mot_cle = '';        // mot cle tape par l'utilisateur
  photos: any[] = [];  // tableau de photo retournees par l'API
  filtres: Filtres | null = null; // filtres selectionnes, null si pas encore appliques

  constructor(private flickrService: Flickr) {}

  // Lance la recherche quand l'utilisateur appui sur le bouton ou sur Entree
  Rechercher() {
    // Ne fait rien si le champ est vide
    if (!this.mot_cle.trim()) {
      return;
    }

    // Appel au service avec le mot cle et les filtres
    this.flickrService.searchPhotos(this.mot_cle, this.filtres).subscribe((data: any) => {
      this.photos = data.photos.photo; // on stocke les photos recues
    });
  }

  // Construit l'URL de la photo selon la taille choisie dans les filtres
  getUrl(photo: any): string {
    let taille = 'm'; // taille par defaut : medium
    
    if (this.filtres?.taille) {
      taille = this.filtres.taille;
    }
    
    return this.flickrService.getPhotoUrl(photo, taille);
  }

  // Appele quand l'utilisateur clique sur "Appliquer" dans le composant Filter
  onFiltresChange(f: Filtres) {
    this.filtres = f;
    // Si un mot cle est deja saisi alors on relance la recherche avec les nouveaux filtres
    if (this.mot_cle) {
      this.Rechercher();
    }
  }
}