import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './component/navbar/navbar';
import { Footer } from './component/footer/footer';
import { Navigationbar } from './component/navigationbar/navigationbar';
import { Products } from './component/products/products';
import { Clock } from './component/clock/clock';
import { Order } from './component/order/order';

@Component({
  selector: 'app-root',
  imports: [Navbar, Footer, Navigationbar,Order,Clock,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('task2');
  status=true;
  toggleTime(){
    this.status=this.status;
  }
}
