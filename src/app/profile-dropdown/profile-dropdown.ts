import { CommonModule, NgIf } from '@angular/common';
import { Component, ElementRef, HostListener, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-profile-dropdown',
  imports: [CommonModule, RouterModule,FormsModule],
  templateUrl: './profile-dropdown.html',
  styleUrl: './profile-dropdown.scss',
})
export class ProfileDropdown {

  isEditing = false;

  user = {
    name: 'Milan Panja',
    email: 'milanpanja731@gmail.com',
    nickname: 'milan',
    provider: 'Google / Gmail',
    tenant: 'dev-6psjd39 (us)',
    image: 'assets/profile.jpg', // optional
  };

  socials = [
    { name: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/' },
    { name: 'LinkedIn', icon: 'fab fa-linkedin', url: 'https://linkedin.com/' },
    { name: 'Instagram', icon: 'fab fa-instagram', url: 'https://instagram.com/' },
    { name: 'Facebook', icon: 'fab fa-facebook', url: 'https://facebook.com/' },
  ];

  toggleEdit() {
    this.isEditing = true;
  }

  cancelEdit() {
    this.isEditing = false;
  }

  saveProfile() {
    console.log('Profile saved:', this.user);
    this.isEditing = false;
  }
}
