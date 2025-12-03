import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-clock',
  imports: [],
  templateUrl: './clock.html',
  styleUrl: './clock.css'
})
export class Clock implements OnInit ,OnDestroy {
  currentTime:Date=new Date()
  intervalId:any
  ngOnInit(): void {
    this.intervalId=setInterval(()=>{
      const now=new Date()
      console.log(this.currentTime)
    },1000);
  }
    ngOnDestroy() {
      clearInterval(this.intervalId)
      console.log("clock destroyed")
  }
 
}
