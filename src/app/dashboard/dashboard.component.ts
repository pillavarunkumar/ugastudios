
import { Component } from '@angular/core';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  constructor(private route:Router){}
  loggedinuser:any
  ngOnInit(){
    const activeUser = localStorage.getItem('activeUser');
    if (activeUser != null) {
      try {
        this.loggedinuser = JSON.parse(activeUser);
      } catch {
        localStorage.removeItem('activeUser');
        this.route.navigateByUrl('/');
      }
    } else {
      this.route.navigateByUrl('/')
    }
  }
logout(){
  localStorage.removeItem("activeUser")
  this.route.navigateByUrl('/')
}
}
