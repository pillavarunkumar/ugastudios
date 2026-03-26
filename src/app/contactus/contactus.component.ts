import { Component } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-contactus',
  templateUrl: './contactus.component.html',
  styleUrl: './contactus.component.css'
})
export class ContactusComponent {
  
    onSubmit() {
      // Show SweetAlert
      Swal.fire({
        title: 'Success!',
        text: 'Your message has been sent.',
        icon: 'success',
        confirmButtonText: 'OK'
      }).then(() => {
        // Clear form after showing the alert
        const form = document.querySelector('form') as HTMLFormElement;
        form.reset();
      });
    }
  }
  

