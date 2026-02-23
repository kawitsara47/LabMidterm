import { Routes, Router } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { DashboardComponent} from './components/dashboard/dashboard';
import { MenuComponent } from './components/menu/menu';
import { inject } from '@angular/core';

// สร้าง Guard สำหรับเช็คการ Login (ข้อ 6.2.2)
const authGuard = () => {
  const router = inject(Router);
  const user = localStorage.getItem('loggedInUser');
  
  if (user) {
    return true; // ถ้ามีข้อมูลผู้ใช้ ให้เข้าหน้าเว็บได้
  } else {
    router.navigate(['/login']); // ถ้าไม่มี ให้เด้งไปหน้า login
    return false;
  }
};

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  
  // ใส่ canActivate เพื่อป้องกันไม่ให้เข้าหน้าอื่นถ้ายังไม่ได้ Login (ข้อ 6.2.2)
  { 
    path: 'dashboard', 
    component: DashboardComponent, 
    canActivate: [authGuard] 
  },
  { 
    path: 'menu/:type', 
    component: MenuComponent, 
    canActivate: [authGuard] 
  }
];