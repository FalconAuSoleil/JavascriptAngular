import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { env } from '../env';

@Injectable({ providedIn: 'root' })
export class Flickr {
  constructor(private http: HttpClient) {}

  // Cherche des photos sur Flickr avec un mot cle et des filtres optionnels
  searchPhotos(motCle: string, filtres?: any) {
    // Parametres obligatoires pour chaque requete
    let params = new HttpParams()
      .set('method', 'flickr.photos.search')
      .set('api_key', env.flickrApiKey)
      .set('text', motCle)
      .set('format', 'json')
      .set('nojsoncallback', '1')   // retourne que du JSOn et pas de JSONP
      .set('per_page', '20')        // nombre de photos par page
      .set('extras', 'url_s,url_m,url_l,owner_name,date_upload'); // champs supplementaires a inclure

    // Si des filtres sont passes, on les ajoute aux parametres
    if (filtres) {
      if (filtres.tri) {
        params = params.set('sort', filtres.tri);
      }        
      if (filtres.tags) {
        params = params.set('tags', filtres.tags);
      }
      if (filtres.safeSearch) {
        params = params.set('safe_search', filtres.safeSearch); // 1=safe, 2=modere, 3=nsfw
      }
      if (filtres.dateMin) {
        // Flickr attend un timestamp Unix (secondes), pas une date lisible
        params = params.set('min_upload_date', new Date(filtres.dateMin).getTime() / 1000 + '');
      }
      if (filtres.dateMax) {
        params = params.set('max_upload_date', new Date(filtres.dateMax).getTime() / 1000 + '');
      }    
      if (filtres.galerie) {
        params = params.set('in_gallery', filtres.galerie);
      }
    }

    return this.http.get<any>(env.flickrApiUrl, { params });
  }

  // Recupere les 6 dernieres photos d'un auteur via son identifiant
  getPhotosByAuteur(userId: string) {
    const params = new HttpParams()
      .set('method', 'flickr.people.getPhotos')
      .set('api_key', env.flickrApiKey)
      .set('user_id', userId)
      .set('format', 'json')
      .set('nojsoncallback', '1')
      .set('per_page', '6')
      .set('extras', 'url_m');
    return this.http.get<any>(env.flickrApiUrl, { params });
  }

  // Recupere les commentaires d'une photo via son identifiant
  getCommentaires(photoId: string) {
    const params = new HttpParams()
      .set('method', 'flickr.photos.comments.getList')
      .set('api_key', env.flickrApiKey)
      .set('photo_id', photoId)
      .set('format', 'json')
      .set('nojsoncallback', '1');
    return this.http.get<any>(env.flickrApiUrl, { params });
  }

  // Recupere la position geographique d'une photo si disponible
  getLocalisation(photoId: string) {
    const params = new HttpParams()
      .set('method', 'flickr.photos.geo.getLocation')
      .set('api_key', env.flickrApiKey)
      .set('photo_id', photoId)
      .set('format', 'json')
      .set('nojsoncallback', '1');
    return this.http.get<any>(env.flickrApiUrl, { params });
  }

  // Construit l'URL d'une photo selon la taille voulu
  getPhotoUrl(photo: any, size: string = 'm'): string {
    return `https://live.staticflickr.com/${photo.server}/${photo.id}_${photo.secret}_${size}.jpg`;
  }
}