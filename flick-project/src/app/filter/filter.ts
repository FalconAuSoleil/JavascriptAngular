import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface Filtres {
  taille: string;
  dateMin: string;
  dateMax: string;
  tri: string;
  safeSearch: string;
  tags: string;
  galerie: string;
}

@Component({
  selector: 'app-filter',
  imports: [FormsModule],
  templateUrl: './filter.html',
  styleUrl: './filter.css',
})
export class Filter {
  // EventEmitter envoie les filtres au composant parent (Search) quand on clique Appliquer
  @Output() filtresChange: EventEmitter<Filtres> = new EventEmitter<Filtres>();

  // Valeurs par defaut des filtres
  filtres: Filtres = {
    taille: '', dateMin: '', dateMax: '',
    tri: 'relevance', safeSearch: '1', tags: '', galerie: ''
  };

  // Envoie les filtres au composant parent
  Appliquer() {
    this.filtresChange.emit(this.filtres);
  }
}