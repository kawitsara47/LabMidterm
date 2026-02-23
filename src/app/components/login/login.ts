import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent implements OnInit {
  email: string = '';
  password: string = '';
  message: string = '';
  usersData: any = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // 6.2.1: กรณีที่ยังไม่ล็อคเอ้าท์ ต้องเข้าหน้าแดชบอร์ดทันที
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
      this.router.navigate(['/dashboard']);
    } else {
      this.fetchUsersData();
    }
  }

  async fetchUsersData() {
    try {
      const response = await fetch('assets/data/users.json');
      this.usersData = await response.json();
    } catch (error) {
      console.error('Error:', error);
    }
  }

  onLogin() {
    const user = this.usersData.users.find((u: any) => u.email === this.email && u.password === this.password);
    if (user) {
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      this.router.navigate(['/dashboard']);
    } else {
      this.message = 'อีเมลหรือรหัสผ่านไม่ถูกต้อง';
    }
  }
}