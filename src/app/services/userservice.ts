import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User {
  id: number;
  email: string;
  password: string;
  fullName: string;
  position: string;
}

@Injectable({
   providedIn: 'root' 
})
export class UserService {
  private userUrl = 'assets/data/user.json'; // path ไปไฟล์ user.json

  constructor(private http: HttpClient) {}

  // ฟังก์ชัน getUsers ต้อง return Observable ของ object ที่มี users[]
  getUsers(): Observable<{ users: User[] }> {
    return this.http.get<{ users: User[] }>(this.userUrl);
  }
}
