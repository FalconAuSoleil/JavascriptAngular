import { Component, OnInit, OnDestroy } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Subscription } from 'rxjs';
import { Flickr, Photo } from '../services/flickr';

@Component({
  selector: 'app-results',
  imports: [DatePipe],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results implements OnInit, OnDestroy {
  photos: Photo[] = [];
  private sub!: Subscription;

  constructor(private flickrService: Flickr) {}

  ngOnInit() {
    this.sub = this.flickrService.photos$.subscribe((photos) => {
      this.photos = photos;
    });
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
