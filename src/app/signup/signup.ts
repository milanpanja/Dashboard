import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [RouterModule,CommonModule,FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class Signup {

   user = {
    name: '',
    nickname: '',
    email: '',
    password: '',
    provider: '',
    tenant: '',
    image: null,
  };

  preview: string | ArrayBuffer | null = null;

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.user.image = file;
      const reader = new FileReader();
      reader.onload = () => (this.preview = reader.result);
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    console.log('Form Data:', this.user);
    alert('Signup successful!');
  }
}
