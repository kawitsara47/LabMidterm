import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Header } from "./components/header/header";
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, Header, FormsModule ,HttpClientModule ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']  // แก้ตรงนี้
})
export class App {
  title = 'my-angular-app';
}
