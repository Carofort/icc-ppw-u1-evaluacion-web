import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { PaisesResponse } from '../models/paises-interface';
import { NumberSymbol } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class PaisesService {
  private http = inject(HttpClient);

  private readonly baseUrl = 'https://restcountries.com/v3.1/all?fields=name,capital,flags';

  getPaises(): Observable<PaisesResponse[]> {
    return this.http.get<PaisesResponse[]>(this.baseUrl);
  }

  getPaisByName(name: string): Observable<PaisesResponse> {
    return this.http
      .get<
        PaisesResponse[]
      >(`https://restcountries.com/v3.1/name/${name}?fields=name,flags,capital,maps,population`)
      .pipe(map((response) => response[0]));
  }
}
