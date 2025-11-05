import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, Input, OnInit, signal, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Mydashboard } from './mydashboard/mydashboard';
import { GettingStarted } from './getting-started/getting-started';
import { Activity } from './activity/activity';
import { Apis } from './apis/apis';
import { Organizations } from './organizations/organizations';
import { ProfileDropdown } from './profile-dropdown/profile-dropdown';
import { HttpClientModule } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { Signup } from './signup/signup';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, CommonModule, HttpClientModule, FormsModule, Mydashboard, GettingStarted, Activity, Apis, Organizations, ProfileDropdown,Signup],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App implements OnInit {
  protected readonly title = signal('dash');

  @ViewChild('dashboard') public dashboard!: Mydashboard;
  @ViewChild('getting-started') public gettingStarted!: GettingStarted;
  @ViewChild('activity') public activity!: Activity;
  @ViewChild('apis') public apis!: Apis;
  @ViewChild('organizations') public organizations!: Organizations;
  @ViewChild('profile-dropdown') public profiledropdown!: ProfileDropdown;
  @ViewChild('signup') public signup!: Signup;

  public activeTab: 'dashboard' | 'getting-started' | 'activity' | 'apis' | 'organizations' | 'profile-dropdown' | 'signup' = 'dashboard';

  // constructor(
  //   private readonly router: Router,
  //   private readonly activatedRoute: ActivatedRoute
  // ) { }
  ngOnInit(): void {
    // ✅ Remove throw error
    console.log('App component initialized.');
  }
  showDropdown = false;

  constructor(private eRef: ElementRef, private router: Router) { }

  toggleProfileDropdown(event: MouseEvent) {
    event.stopPropagation(); // Prevent closing when clicking inside button
    this.showDropdown = !this.showDropdown;

  }

  openLink(link: string) {
    this.router.navigate([link]);

  }



  // Detect outside clicks
  @HostListener('document:click', ['$event'])
  clickOutside(event: MouseEvent) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.showDropdown = false;

    }
  }

  // public Dropdown(): void {
  //   this.router.navigate(['dropdown'], { relativeTo: this.activatedRoute });
  // }


  searchTerm: string = '';

  // 👇 Example data – replace this with your own page data
  allData = [
    { title: 'Angular Tutorial', link: '/angular-tutorial' },
    { title: 'FastAPI Guide', link: '/fastapi' },
    { title: 'NestJS API Setup', link: '/nestjs' },
    { title: 'Django Project', link: '/django' },
    { title: 'PostgreSQL Database', link: '/postgres' },
  ];

  get filteredData() {
    if (!this.searchTerm) return [];
    return this.allData.filter(item =>
      item.title.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
  protected onActivate(event: any) {
    // Handle the activation of the router outlet
    console.log('Activated component:', event);
  }


 
}

