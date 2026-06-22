import { Component, signal } from '@angular/core';
import { PhotoDetail } from './photo-detail/photo-detail';
import { Search } from './search/search';
import { Results } from './results/results';

@Component({
  selector: 'app-root',
  imports: [PhotoDetail, Search, Results],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('flick-project');
}
