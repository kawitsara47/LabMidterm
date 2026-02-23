import { Component, Input } from '@angular/core';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  // เพิ่ม @Input() เพื่อให้ component นี้สามารถรับค่าจาก parent ได้
  @Input() fullName: string = '';
  @Input() position: string = '';

  onLogout(): void {
    // โลจิกสำหรับการออกจากระบบ
    alert('ออกจากระบบแล้ว');
  }
}

