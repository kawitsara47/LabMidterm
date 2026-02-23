import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { CoffeeService, Coffee } from '../../services/CoffeeService';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.scss'],
})
export class MenuComponent implements OnInit {
  private coffeeService = inject(CoffeeService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  allCoffee = signal<Coffee[]>([]);
  selectedMenu = signal<string>('ร้อน'); 
  user = signal<any>(null);

  // ข้อ 11: กรองข้อมูลจาก JSON ตาม TypeName
  filteredCoffee = computed(() => {
    const type = this.selectedMenu();
    // กรองข้อมูลโดยเทียบกับ item.TypeProduct.TypeName ใน JSON
    return this.allCoffee().filter(c => c.TypeProduct?.TypeName === type);
  });

  // ข้อ 10: ชื่อเมนูสำหรับแสดงผล
  menuDisplayName = computed(() => {
    const type = this.selectedMenu();
    return type; // คืนค่า "ร้อน", "เย็น", หรือ "ปั่น" เพื่อใช้แสดงในหน้าหลัก / เมนู...
  });

  ngOnInit(): void {
    const storedUser = localStorage.getItem('loggedInUser');
    if (storedUser) {
      this.user.set(JSON.parse(storedUser));
    }

    this.route.paramMap.subscribe(params => {
      const typeParam = params.get('type');
      const mapType: Record<string, string> = {
        hot: 'ร้อน',
        cool: 'เย็น',
        smooty: 'ปั่น'
      };
      
      if (typeParam && mapType[typeParam]) {
        this.selectedMenu.set(mapType[typeParam]);
      }
      this.loadCoffee();
    });
  }

  loadCoffee(): void {
  this.coffeeService.getCoffee().subscribe({
    next: (res: any) => {
      console.log('Data from JSON:', res);
      if (res && res.Coffee) {
        this.allCoffee.set(res.Coffee);
      } else if (Array.isArray(res)) {
        this.allCoffee.set(res);
      }
    },
    error: (err) => console.error('โหลดบ่สำเร็จ:', err)
  });
}

  selectMenu(menu: string): void {
    this.router.navigate(['/menu', menu]);
  }

  logout(): void {
    localStorage.removeItem('loggedInUser');
    this.router.navigate(['/login']);
  }

  addToCart(coffee: Coffee): void {
    console.log('เพิ่มลงรถเข็น:', coffee.ProductName);
  }

  onImageError(event: any): void {
    event.target.src = 'assets/images/default.png';
  }
}