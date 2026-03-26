import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { HomeComponent } from './home/home.component';
import { ServicesComponent } from './services/services.component';
import { AboutComponent } from './about/about.component';
import { ContactusComponent } from './contactus/contactus.component';
import { LoginComponent } from './login/login.component';

  const routes: Routes = [
    {path:'',component:LoginComponent},
    { path: 'user', component:DashboardComponent,
      children:[
        { path: '', redirectTo: 'userhome', pathMatch: 'full' },
        { path: 'userhome', component: HomeComponent},
        { path: 'services', component: ServicesComponent },
        { path: 'about', component: AboutComponent },
        { path: 'contact', component: ContactusComponent},
      ]
    },
    { path: '**', redirectTo: '' }
     
  ];
    
 
 
  
  @NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
  })
  export class AppRoutingModule { }
