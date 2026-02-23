import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent implements OnInit {

  user: any = null;
  selectedMenu: string = '';

  constructor(private router: Router) {}

  ngOnInit() {
  const storedUser = localStorage.getItem('loggedInUser');
  if (storedUser) {
    this.user = JSON.parse(storedUser);
  } else {
    // 6.2.2 เพิ่มเติม: ถ้าไม่มี user ใน storage ให้ดีดกลับ login ทันที
    // ป้องกันกรณีคนแอบพิมพ์ /dashboard เข้ามาตรงๆ
    this.router.navigate(['/login']);
  }
}

  logout() {
    localStorage.removeItem('loggedInUser');
    this.router.navigate(['/login']);
  }

  selectMenu(menu: string) {
    this.selectedMenu = menu;

    // ไปหน้าเมนูตามประเภท
    this.router.navigate(['/menu', menu], {
      queryParams: { user: this.user?.id || '' }
    });
  }
}
