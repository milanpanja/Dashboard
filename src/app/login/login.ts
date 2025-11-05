import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [RouterModule,CommonModule,FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

   user = {
    email: '',
    password: '',
  };

  onSubmit() {
    console.log('Login Data:', this.user);
    alert(`Welcome back, ${this.user.email}!`);
  }

}
