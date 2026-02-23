import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Coffee {
  ProductNo: number;
  ProductName: string;
  TypeProduct?: {
    TypeNo: number;
    TypeName: string;
    Image?: string;
  };
  Description: string;
  Image?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CoffeeService {
  constructor(private http: HttpClient) {}

  // เพิ่ม parameter query เพื่อ bypass cache
  getCoffee(query: string = ''): Observable<Coffee[]> {
    return this.http
      .get<{ Coffee: Coffee[] }>(`assets/data/data.json${query}`)
      .pipe(map(data => data.Coffee));
  }
}
