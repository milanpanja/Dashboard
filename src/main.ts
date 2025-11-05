import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router'; 
import { Signup } from './app/signup/signup';
import { Login } from './app/login/login';




bootstrapApplication(App, {
  providers: [
    provideHttpClient(), // ✅ Required for HttpClient
     provideRouter([
      { path: 'signup', component: Signup },
      { path: 'login', component: Login },
      
    ]),
  ]
})

.catch(err => console.error(err));
