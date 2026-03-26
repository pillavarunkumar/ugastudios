import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  email: string = '';
  contact: string = '';
  confirmpassword: string = '';


loginform:FormGroup=new FormGroup({});

constructor(private route:Router, private fb:FormBuilder){
  this.loginform=this.fb.group({
    username:['', Validators.required],
    password:['', Validators.required]
  }
)
}
getStoredUsers(): any[] {
  const users = localStorage.getItem('users');
  if (!users) {
    return [];
  }

  try {
    const parsed = JSON.parse(users);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return parsed ? [parsed] : [];
  } catch {
    localStorage.removeItem('users');
    return [];
  }
}

signup(){
  const username = this.username.trim();
  const email = this.email.trim();
  const contact = this.contact.trim();

  if (!username || !this.password || !this.confirmpassword || !email || !contact) {
    alert("Please fill all fields");
    return;
  }

  if (username.length < 5) {
    alert("Username must be at least 5 characters");
    return;
  }

  if (this.password.length < 8) {
    alert("Password must be at least 8 characters");
    return;
  }

  if (this.password !== this.confirmpassword) {
    alert("Passwords do not match");
    return;
  }

  const users = this.getStoredUsers();
  const alreadyExists = users.some((user: any) => user.username === username);
  if (alreadyExists) {
    alert("Username already exists");
    return;
  }

  users.push({
    username,
    password: this.password,
    email,
    contact,
  });

  localStorage.setItem('users', JSON.stringify(users));
  this.username = '';
  this.password = '';
  this.confirmpassword = '';
  this.email = '';
  this.contact = '';
  alert("Registration successful");
}

checklogin(){
  const username = this.loginform.value.username;
  const password = this.loginform.value.password;

  if(username =="admin" && password == "admin123"){
    this.route.navigateByUrl('/user/userhome')
    localStorage.setItem('activeUser', JSON.stringify({ username }));
    alert("login success")
  }
  else{
    const users = this.getStoredUsers();
    const matchedUser = users.find((user: any) => user.username === username && user.password === password);
    if(matchedUser){
      localStorage.setItem('activeUser', JSON.stringify({ username: matchedUser.username }));
      this.route.navigateByUrl('/user/userhome')
    }
    else{
      alert("login failed")
    }
  }

}

}
